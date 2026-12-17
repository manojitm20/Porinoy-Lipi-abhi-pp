import express from 'express';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import { adminAccounts, customAssets, rsvps, storyItems, wishes } from './src/db/schema.ts';
import { asc, desc, eq, sql } from 'drizzle-orm';
import {
  hashPassword,
  requireAdmin,
  signAdminSessionToken,
  timingSafeEqualStrings,
  verifyPasswordHash,
  type AuthRequest,
} from './src/middleware/auth.ts';
import { VALID_ANIMATION_PRESETS, VALID_ASSET_KEYS } from './src/data/assetRegistry.ts';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_ASSET_BYTES = 4 * 1024 * 1024; // 4 MB decoded PNG limit

function decodeValidatedPng(rawInput: string): { base64: string; buffer: Buffer } | null {
  if (typeof rawInput !== 'string') return null;
  const trimmed = rawInput.trim();
  const base64 = trimmed.startsWith('data:image/png;base64,')
    ? trimmed.slice('data:image/png;base64,'.length)
    : trimmed;

  if (!base64 || base64.length > 6_000_000 || !/^[A-Za-z0-9+/=]+$/.test(base64)) {
    return null;
  }

  const buffer = Buffer.from(base64, 'base64');
  if (buffer.length < 16 || buffer.length > MAX_ASSET_BYTES) {
    return null;
  }

  if (!buffer.subarray(0, 8).equals(PNG_MAGIC)) {
    return null;
  }

  return { base64, buffer };
}

const smallJsonParser = express.json({ limit: '256kb' });
const assetJsonParser = express.json({ limit: '8mb' });
const storyJsonParser = express.json({ limit: '6mb' });

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/admin/assets/') || req.path === '/api/admin/stories') {
      next();
      return;
    }
    smallJsonParser(req, res, next);
  });

  // Admin auth status check (whether env passcode or claimed DB admin exists)
  app.get('/api/admin/auth/status', async (_req, res) => {
    try {
      const envPass = (process.env.ADMIN_PASSCODE || '').trim();
      if (envPass) {
        res.json({ configured: true, envManaged: true });
        return;
      }
      const rows = await db
        .select({ id: adminAccounts.id })
        .from(adminAccounts)
        .limit(1);
      res.json({ configured: rows.length > 0, envManaged: false });
    } catch (err) {
      console.error('Failed to check admin auth status:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  // One-time first-run admin setup (disabled once claimed or when ADMIN_PASSCODE is set)
  app.post('/api/admin/auth/setup', async (req, res) => {
    const envPass = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPass) {
      res.status(409).json({ error: 'Admin login is already configured via environment secrets.' });
      return;
    }

    const { adminId, password } = req.body ?? {};
    const cleanId = typeof adminId === 'string' ? adminId.trim() : '';
    const cleanPass = typeof password === 'string' ? password : '';

    if (cleanId.length < 2 || cleanId.length > 64) {
      res.status(400).json({ error: 'Admin ID must be between 2 and 64 characters.' });
      return;
    }
    if (cleanPass.length < 4 || cleanPass.length > 128) {
      res.status(400).json({ error: 'Password must be between 4 and 128 characters.' });
      return;
    }

    try {
      const existing = await db
        .select({ id: adminAccounts.id })
        .from(adminAccounts)
        .limit(1);
      if (existing.length > 0) {
        res.status(409).json({ error: 'Admin account is already set up. Please log in.' });
        return;
      }

      const passwordHash = hashPassword(cleanPass);
      await db.insert(adminAccounts).values({
        adminId: cleanId,
        passwordHash,
      });

      const token = signAdminSessionToken(cleanId);
      res.json({ token, adminId: cleanId });
    } catch (err) {
      console.error('Failed to set up admin account:', err);
      res.status(500).json({ error: 'Could not configure admin account.' });
    }
  });

  // Admin ID & Password login
  app.post('/api/admin/auth/login', async (req, res) => {
    const { adminId, password } = req.body ?? {};
    const cleanId = typeof adminId === 'string' ? adminId.trim() : '';
    const cleanPass = typeof password === 'string' ? password : '';

    if (!cleanId || !cleanPass) {
      res.status(400).json({ error: 'Admin ID and password are required.' });
      return;
    }

    const envPass = (process.env.ADMIN_PASSCODE || '').trim();
    if (envPass) {
      const expectedId = (process.env.ADMIN_ID || 'Admin').trim();
      if (
        timingSafeEqualStrings(cleanId, expectedId) &&
        timingSafeEqualStrings(cleanPass, envPass)
      ) {
        const token = signAdminSessionToken(cleanId);
        res.json({ token, adminId: cleanId });
        return;
      }
      res.status(401).json({ error: 'Invalid Admin ID or Password.' });
      return;
    }

    try {
      const [account] = await db
        .select()
        .from(adminAccounts)
        .where(eq(adminAccounts.adminId, cleanId))
        .limit(1);

      if (!account || !verifyPasswordHash(cleanPass, account.passwordHash)) {
        res.status(401).json({ error: 'Invalid Admin ID or Password.' });
        return;
      }

      const token = signAdminSessionToken(account.adminId);
      res.json({ token, adminId: account.adminId });
    } catch (err) {
      console.error('Admin login error:', err);
      res.status(500).json({ error: 'Login failed due to server error.' });
    }
  });

  // Admin auth verification probe
  app.get('/api/admin/me', requireAdmin, (req: AuthRequest, res) => {
    res.json({
      authorized: true,
      adminId: req.admin?.adminId || null,
      method: req.admin?.method || 'password',
    });
  });

  // Public custom asset metadata listing (no raw image payloads)
  app.get('/api/assets', async (_req, res) => {
    try {
      const rows = await db
        .select({
          assetKey: customAssets.assetKey,
          version: customAssets.version,
          animationPreset: customAssets.animationPreset,
          bgRemoved: customAssets.bgRemoved,
          bgMode: customAssets.bgMode,
          tolerance: customAssets.tolerance,
          updatedAt: customAssets.updatedAt,
        })
        .from(customAssets);

      const assets: Record<
        string,
        {
          version: number;
          animationPreset: string;
          bgRemoved: boolean;
          bgMode: string;
          tolerance: number;
          updatedAt: string;
        }
      > = {};

      for (const row of rows) {
        if (VALID_ASSET_KEYS.has(row.assetKey)) {
          assets[row.assetKey] = {
            version: row.version,
            animationPreset: row.animationPreset,
            bgRemoved: row.bgRemoved,
            bgMode: row.bgMode,
            tolerance: row.tolerance,
            updatedAt: row.updatedAt.toISOString(),
          };
        }
      }

      res.setHeader('Cache-Control', 'no-cache');
      res.json({ assets });
    } catch (err: unknown) {
      console.error('Failed to list custom assets:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  // Public binary PNG endpoint for customized assets
  app.get('/api/assets/:key', async (req, res) => {
    const { key } = req.params;
    if (!VALID_ASSET_KEYS.has(key)) {
      res.status(404).json({ error: 'Asset not found' });
      return;
    }

    try {
      const [row] = await db
        .select({
          mimeType: customAssets.mimeType,
          imageBase64: customAssets.imageBase64,
        })
        .from(customAssets)
        .where(eq(customAssets.assetKey, key))
        .limit(1);

      if (!row) {
        res.status(404).json({ error: 'Custom asset not uploaded' });
        return;
      }

      const buffer = Buffer.from(row.imageBase64, 'base64');
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader(
        'Cache-Control',
        req.query.v ? 'public, max-age=31536000, immutable' : 'no-cache',
      );
      res.send(buffer);
    } catch (err: unknown) {
      console.error('Failed to fetch custom asset binary:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  // Admin upload / update custom processed PNG asset
  app.post(
    '/api/admin/assets/:key',
    assetJsonParser,
    requireAdmin,
    async (req: AuthRequest, res) => {
      const key = String(req.params.key || '');
      if (!VALID_ASSET_KEYS.has(key)) {
        res.status(400).json({ error: 'Invalid asset key.' });
        return;
      }

      const { imageBase64, bgRemoved, bgMode, tolerance, animationPreset } = req.body ?? {};
      const parsedPng = decodeValidatedPng(imageBase64);
      if (!parsedPng) {
        res.status(400).json({ error: 'Invalid PNG image payload or exceeds 4MB limit.' });
        return;
      }

      const safeAnimation =
        typeof animationPreset === 'string' && VALID_ANIMATION_PRESETS.has(animationPreset)
          ? animationPreset
          : 'none';
      const safeBgMode =
        bgMode === 'edge-flood' || bgMode === 'chroma-key' || bgMode === 'keep'
          ? bgMode
          : 'edge-flood';
      const safeTolerance =
        typeof tolerance === 'number' && Number.isFinite(tolerance)
          ? Math.max(0, Math.min(120, Math.round(tolerance)))
          : 32;
      const safeBgRemoved = typeof bgRemoved === 'boolean' ? bgRemoved : safeBgMode !== 'keep';
      const updatedBy = req.admin?.adminId || req.user?.email || 'admin';

      try {
        const [saved] = await db
          .insert(customAssets)
          .values({
            assetKey: key,
            mimeType: 'image/png',
            imageBase64: parsedPng.base64,
            bgRemoved: safeBgRemoved,
            bgMode: safeBgMode,
            tolerance: safeTolerance,
            animationPreset: safeAnimation,
            version: 1,
            updatedBy,
            updatedAt: new Date(),
          })
          .onConflictDoUpdate({
            target: customAssets.assetKey,
            set: {
              mimeType: 'image/png',
              imageBase64: parsedPng.base64,
              bgRemoved: safeBgRemoved,
              bgMode: safeBgMode,
              tolerance: safeTolerance,
              animationPreset: safeAnimation,
              version: sql`${customAssets.version} + 1`,
              updatedBy,
              updatedAt: new Date(),
            },
          })
          .returning({
            assetKey: customAssets.assetKey,
            version: customAssets.version,
            animationPreset: customAssets.animationPreset,
            bgRemoved: customAssets.bgRemoved,
            bgMode: customAssets.bgMode,
            tolerance: customAssets.tolerance,
            updatedAt: customAssets.updatedAt,
          });

        res.json({
          success: true,
          asset: {
            ...saved,
            updatedAt: saved.updatedAt.toISOString(),
          },
        });
      } catch (err: unknown) {
        console.error('Failed to save custom asset:', err);
        res.status(500).json({ error: 'Failed to save custom asset to database.' });
      }
    },
  );

  // Admin delete / restore default asset
  app.delete('/api/admin/assets/:key', requireAdmin, async (req: AuthRequest, res) => {
    const key = String(req.params.key || '');
    if (!VALID_ASSET_KEYS.has(key)) {
      res.status(400).json({ error: 'Invalid asset key.' });
      return;
    }

    try {
      await db.delete(customAssets).where(eq(customAssets.assetKey, key));
      res.json({ success: true, assetKey: key });
    } catch (err: unknown) {
      console.error('Failed to delete custom asset:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  // Public custom Story Items listing
  app.get('/api/stories', async (_req, res) => {
    try {
      const rows = await db.select().from(storyItems).orderBy(asc(storyItems.id));
      res.json({ stories: rows });
    } catch (err) {
      console.error('Failed to fetch stories:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  // Admin create / update Story Item
  app.post(
    '/api/admin/stories',
    storyJsonParser,
    requireAdmin,
    async (req: AuthRequest, res) => {
      const body = req.body ?? {};
      const storyKey = String(body.storyKey || body.id || '').trim();
      const chapter = body.chapter === 'celebration' ? 'celebration' : 'early';
      const image = typeof body.image === 'string' ? body.image.trim() : '';
      const titleBn = typeof body.titleBn === 'string' ? body.titleBn.trim() : '';
      const titleEn = typeof body.titleEn === 'string' ? body.titleEn.trim() : '';

      const isSafeImage =
        image.startsWith('/') ||
        image.startsWith('https://') ||
        image.startsWith('http://') ||
        /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(image);

      if (
        !storyKey ||
        !/^[a-zA-Z0-9_-]{1,64}$/.test(storyKey) ||
        !image ||
        image.length > 5_500_000 ||
        !isSafeImage ||
        !titleBn ||
        !titleEn
      ) {
        res.status(400).json({ error: 'Valid storyKey, image, titleBn, and titleEn are required.' });
        return;
      }

      const payload = {
        storyKey,
        chapter,
        image,
        alt: typeof body.alt === 'string' && body.alt.trim() ? body.alt.trim() : titleEn,
        tiltClass: typeof body.tiltClass === 'string' ? body.tiltClass : '-rotate-2',
        pinColorClass:
          typeof body.pinColorClass === 'string' ? body.pinColorClass : 'bg-light-secondary',
        metaBn: typeof body.metaBn === 'string' ? body.metaBn : '',
        metaEn: typeof body.metaEn === 'string' ? body.metaEn : '',
        titleBn: titleBn.slice(0, 120),
        titleEn: titleEn.slice(0, 120),
        descBn: typeof body.descBn === 'string' ? body.descBn.slice(0, 500) : titleBn,
        descEn: typeof body.descEn === 'string' ? body.descEn.slice(0, 500) : titleEn,
      };

      try {
        const [saved] = await db
          .insert(storyItems)
          .values(payload)
          .onConflictDoUpdate({
            target: storyItems.storyKey,
            set: payload,
          })
          .returning();

        res.json({ success: true, story: saved });
      } catch (err) {
        console.error('Failed to save story item:', err);
        res.status(500).json({ error: 'Database error' });
      }
    },
  );

  // Admin delete Story Item
  app.delete('/api/admin/stories/:storyKey', requireAdmin, async (req: AuthRequest, res) => {
    const storyKey = String(req.params.storyKey || '').trim();
    if (!storyKey || !/^[a-zA-Z0-9_-]{1,64}$/.test(storyKey)) {
      res.status(400).json({ error: 'Invalid story key.' });
      return;
    }

    try {
      await db.delete(storyItems).where(eq(storyItems.storyKey, storyKey));
      res.json({ success: true, storyKey });
    } catch (err) {
      console.error('Failed to delete story item:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  // Existing RSVP & Wishes API Routes
  app.post('/api/rsvps', async (req, res) => {
    try {
      const { name, contact, attending, events, guests, submittedAt } = req.body;
      if (!name || !attending) {
        res.status(400).json({ error: 'Name and attending status are required.' });
        return;
      }
      const [inserted] = await db
        .insert(rsvps)
        .values({
          name,
          contact: contact || '',
          attending,
          events: Array.isArray(events) ? events.join(', ') : (events || ''),
          guests: guests || 1,
          submittedAt: submittedAt || new Date().toISOString(),
        })
        .returning();
      res.json({ success: true, rsvp: inserted });
    } catch (err: unknown) {
      console.error('Failed to save RSVP:', err);
      const msg = err instanceof Error ? err.message : 'Database error';
      res.status(500).json({ error: msg });
    }
  });

  app.get('/api/rsvps', requireAdmin, async (_req, res) => {
    try {
      const rows = await db.select().from(rsvps).orderBy(desc(rsvps.id)).limit(50);
      res.json({ rsvps: rows });
    } catch (err: unknown) {
      console.error('Failed to fetch rsvps:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  app.get('/api/wishes', async (_req, res) => {
    try {
      const rows = await db.select().from(wishes).orderBy(desc(wishes.id)).limit(50);
      res.json({ wishes: rows });
    } catch (err: unknown) {
      console.error('Failed to fetch wishes:', err);
      res.status(500).json({ error: 'Database error' });
    }
  });

  app.post('/api/wishes', async (req, res) => {
    try {
      const { author, message, accent } = req.body;
      if (!author || !message) {
        res.status(400).json({ error: 'Author and message are required.' });
        return;
      }
      const [inserted] = await db
        .insert(wishes)
        .values({
          author,
          message,
          accent: accent || 'primary',
        })
        .returning();
      res.json({ success: true, wish: inserted });
    } catch (err: unknown) {
      console.error('Failed to post wish:', err);
      const msg = err instanceof Error ? err.message : 'Database error';
      res.status(500).json({ error: msg });
    }
  });

  // Structured JSON error handler for oversized payloads or malformed JSON
  app.use(
    (
      err: { status?: number; type?: string; message?: string },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction,
    ) => {
      if (err?.type === 'entity.too.large' || err?.status === 413) {
        res.status(413).json({ error: 'Uploaded payload is too large. Please use a smaller image.' });
        return;
      }
      if (err?.type === 'entity.parse.failed' || err?.status === 400) {
        res.status(400).json({ error: 'Invalid JSON request payload.' });
        return;
      }
      next(err);
    },
  );

  // Vite middleware for frontend development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
