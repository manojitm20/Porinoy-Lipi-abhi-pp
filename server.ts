import express from 'express';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import { rsvps, wishes, users } from './src/db/schema.ts';
import { desc, eq } from 'drizzle-orm';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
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

  app.get('/api/rsvps', async (_req, res) => {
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
