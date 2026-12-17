import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAssets } from '../context/AssetsContext';
import {
  ANIMATION_CLASS_MAP,
  ANIMATION_OPTIONS,
  ASSET_CATALOG,
  type AnimationPreset,
  type AssetDefinition,
  type BgRemovalMode,
} from '../data/assetRegistry';
import type { LangMode } from '../data/weddingData';
import {
  loadImageFromFile,
  processImageWithBgRemoval,
  type ProcessedImageResult,
  type RgbColor,
} from '../utils/bgRemover';
import { SafeImage } from './SafeImage';

interface AdminDashboardViewProps {
  lang: LangMode;
}

type FilterTab = 'all' | 'animated' | 'static' | 'customized';

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ lang }) => {
  const { token, isAuthenticated, logout } = useAdminAuth();
  const { customAssets, getAssetUrl, getAnimationPreset, refreshAssets } = useAssets();

  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusBanner, setStatusBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );
  const [confirmResetKey, setConfirmResetKey] = useState<string | null>(null);
  const [resettingKey, setResettingKey] = useState<string | null>(null);

  // Studio modal state
  const [activeAsset, setActiveAsset] = useState<AssetDefinition | null>(null);
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string | null>(null);
  const [bgMode, setBgMode] = useState<BgRemovalMode>('edge-flood');
  const [tolerance, setTolerance] = useState<number>(32);
  const [feather, setFeather] = useState<number>(5);
  const [autoTrim, setAutoTrim] = useState<boolean>(true);
  const [pickedColor, setPickedColor] = useState<RgbColor | null>(null);
  const [animationPreset, setAnimationPreset] = useState<AnimationPreset>('none');
  const [previewAnimate, setPreviewAnimate] = useState<boolean>(true);
  const [processed, setProcessed] = useState<ProcessedImageResult | null>(null);
  const [processingError, setProcessingError] = useState('');
  const [saving, setSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Re-run Canvas background removal whenever source image or parameters change
  useEffect(() => {
    if (!sourceImg) {
      setProcessed(null);
      return;
    }
    try {
      const result = processImageWithBgRemoval(sourceImg, {
        mode: bgMode,
        tolerance,
        feather,
        autoTrim,
        maxExportPx: activeAsset?.maxExportPx ?? 800,
        targetColor: pickedColor,
      });
      setProcessed(result);
      setProcessingError('');
    } catch (err: unknown) {
      setProcessingError(err instanceof Error ? err.message : 'Failed to process image.');
    }
  }, [sourceImg, bgMode, tolerance, feather, autoTrim, pickedColor, activeAsset]);

  const openEditor = useCallback(
    (asset: AssetDefinition) => {
      const existingMeta = customAssets[asset.key];
      setActiveAsset(asset);
      setSourceImg(null);
      setSourcePreviewUrl(null);
      setProcessed(null);
      setProcessingError('');
      setPickedColor(null);
      setBgMode(
        existingMeta?.bgMode === 'edge-flood' ||
          existingMeta?.bgMode === 'chroma-key' ||
          existingMeta?.bgMode === 'keep'
          ? existingMeta.bgMode
          : asset.recommendBgRemoval
            ? 'edge-flood'
            : 'keep',
      );
      setTolerance(existingMeta?.tolerance ?? 32);
      setFeather(5);
      setAutoTrim(asset.recommendBgRemoval);
      setAnimationPreset(getAnimationPreset(asset.key));
      setPreviewAnimate(true);
    },
    [customAssets, getAnimationPreset],
  );

  const closeEditor = () => {
    if (sourcePreviewUrl && sourcePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(sourcePreviewUrl);
    }
    setActiveAsset(null);
    setSourceImg(null);
    setSourcePreviewUrl(null);
    setProcessed(null);
    setProcessingError('');
  };

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setProcessingError('Please choose a valid image file (JPG, PNG, WEBP).');
      return;
    }
    try {
      const loaded = await loadImageFromFile(file);
      if (sourcePreviewUrl && sourcePreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(sourcePreviewUrl);
      }
      setSourcePreviewUrl(URL.createObjectURL(file));
      setPickedColor(null);
      setSourceImg(loaded);
      setProcessingError('');
    } catch (err: unknown) {
      setProcessingError(err instanceof Error ? err.message : 'Unable to read image.');
    }
  };

  const handleLoadBuiltInAsset = async () => {
    if (!activeAsset) return;
    try {
      const res = await fetch(getAssetUrl(activeAsset.key, activeAsset.defaultPath));
      if (!res.ok) throw new Error('Could not load current image.');
      const blob = await res.blob();
      const file = new File([blob], `${activeAsset.key}.png`, { type: blob.type || 'image/png' });
      await handleFileSelected(file);
    } catch (err: unknown) {
      setProcessingError(err instanceof Error ? err.message : 'Failed to load current image.');
    }
  };

  const handleEyedropperClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!sourceImg) return;
    const imgEl = e.currentTarget;
    const rect = imgEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    const px = Math.max(0, Math.min(sourceImg.naturalWidth - 1, Math.floor(relX * sourceImg.naturalWidth)));
    const py = Math.max(0, Math.min(sourceImg.naturalHeight - 1, Math.floor(relY * sourceImg.naturalHeight)));

    const tmpCanvas = document.createElement('canvas');
    tmpCanvas.width = sourceImg.naturalWidth;
    tmpCanvas.height = sourceImg.naturalHeight;
    const ctx = tmpCanvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(sourceImg, 0, 0);
    const pixel = ctx.getImageData(px, py, 1, 1).data;
    setPickedColor({ r: pixel[0], g: pixel[1], b: pixel[2] });
    if (bgMode === 'keep') {
      setBgMode('edge-flood');
    }
  };

  const handlePublishAsset = async () => {
    if (!activeAsset || !processed || !token) return;
    setSaving(true);
    setProcessingError('');
    try {
      const res = await fetch(`/api/admin/assets/${encodeURIComponent(activeAsset.key)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          imageBase64: processed.dataUrl,
          bgRemoved: bgMode !== 'keep',
          bgMode,
          tolerance,
          animationPreset,
        }),
      });

      if (res.status === 401 || res.status === 403) {
        logout();
        throw new Error('Admin session expired. Please log in again.');
      }

      const payload = (await res.json()) as {
        error?: string;
        asset?: {
          assetKey: string;
          version: number;
          animationPreset: AnimationPreset;
          bgRemoved: boolean;
          updatedAt: string;
        };
      };

      if (!res.ok || !payload.asset) {
        throw new Error(payload.error || 'Failed to save asset on server.');
      }

      await refreshAssets();
      setStatusBanner({
        type: 'success',
        text: `${activeAsset.nameEn} (${activeAsset.nameBn}) processed and published across all devices.`,
      });
      closeEditor();
    } catch (err: unknown) {
      setProcessingError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetAsset = async (asset: AssetDefinition) => {
    if (!token) return;
    setResettingKey(asset.key);
    try {
      const res = await fetch(`/api/admin/assets/${encodeURIComponent(asset.key)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        logout();
        throw new Error('Admin session expired. Please log in again.');
      }
      if (!res.ok) {
        const json = (await res.json()) as { error?: string };
        throw new Error(json.error || 'Could not restore default asset.');
      }
      await refreshAssets();
      setConfirmResetKey(null);
      setStatusBanner({
        type: 'success',
        text: `${asset.nameEn} restored to built-in default.`,
      });
    } catch (err: unknown) {
      setStatusBanner({
        type: 'error',
        text: err instanceof Error ? err.message : 'Restore failed.',
      });
    } finally {
      setResettingKey(null);
    }
  };

  const counts = useMemo(() => {
    const animated = ASSET_CATALOG.filter((a) => a.category === 'animated').length;
    const staticCount = ASSET_CATALOG.filter((a) => a.category === 'static').length;
    const customized = ASSET_CATALOG.filter((a) => Boolean(customAssets[a.key])).length;
    return { total: ASSET_CATALOG.length, animated, staticCount, customized };
  }, [customAssets]);

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ASSET_CATALOG.filter((asset) => {
      if (filterTab === 'animated' && asset.category !== 'animated') return false;
      if (filterTab === 'static' && asset.category !== 'static') return false;
      if (filterTab === 'customized' && !customAssets[asset.key]) return false;
      if (!q) return true;
      return (
        asset.key.toLowerCase().includes(q) ||
        asset.nameEn.toLowerCase().includes(q) ||
        asset.nameBn.toLowerCase().includes(q) ||
        asset.sectionEn.toLowerCase().includes(q) ||
        asset.sectionBn.toLowerCase().includes(q)
      );
    });
  }, [filterTab, searchQuery, customAssets]);

  const liveStudioAnimClass = previewAnimate ? ANIMATION_CLASS_MAP[animationPreset] || '' : '';

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="relative z-10">
      {/* Studio Description Strip */}
      <div className="mb-6 rounded-2xl bg-emerald-deep text-paper border-2 border-turmeric p-5 shadow-lg">
        <h2 className="font-headline text-title-lg text-gold-lt font-bold">
          <span className="lang-bn">অ্যাপের সকল অ্যানিমেটেড ও ডিজাইন উপাদান ব্যবস্থাপনা</span>
          <span className="lang-en">App Elements &amp; Animation Manager (All {counts.total} Elements)</span>
        </h2>
        <p className="font-body text-body-md text-paper/90 mt-1">
          {lang === 'bn'
            ? 'যেকোনো উপাদানের ছবি আপলোড করুন—স্বয়ংক্রিয়ভাবে ব্যাকগ্রাউন্ড মুছে গিয়ে অ্যানিমেশনসহ পুরো অ্যাপে ও সব ডিভাইসে প্রদর্শিত হবে।'
            : 'Upload or replace any animated or static element below. Backgrounds are removed into clean transparent PNGs and synced across all devices.'}
        </p>
      </div>

      {/* Status Banner */}
      {statusBanner && (
        <div
          className={`mb-6 rounded-xl px-4 py-3 border flex items-center justify-between gap-3 shadow-sm ${
            statusBanner.type === 'success'
              ? 'bg-emerald-deep/10 border-emerald-deep/40 text-emerald-ink'
              : 'bg-sindoor/10 border-sindoor/40 text-sindoor-deep'
          }`}
        >
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              {statusBanner.type === 'success' ? 'check_circle' : 'error'}
            </span>
            <span>{statusBanner.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-xs underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Toolbar: Tabs + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `All Elements (${counts.total})` },
              { id: 'animated', label: `Animated (${counts.animated})` },
              { id: 'static', label: `Portraits & Static (${counts.staticCount})` },
              { id: 'customized', label: `Custom Uploaded (${counts.customized})` },
            ] as { id: FilterTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                filterTab === tab.id
                  ? 'bg-emerald-deep text-gold-lt border-turmeric shadow'
                  : 'bg-paper text-brown border-turmeric/40 hover:border-turmeric'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <span
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-brown/50 text-lg"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'bn' ? 'উপাদানের নাম খুঁজুন...' : 'Search elements (e.g. palki, diya)...'
            }
            className="w-full pl-9 pr-3 py-2 rounded-full bg-paper border border-turmeric/50 text-sm focus:outline-none focus:ring-2 focus:ring-turmeric"
          />
        </div>
      </div>

      {/* Elements Grid */}
      {filteredCatalog.length === 0 ? (
        <div className="rounded-xl bg-paper border border-turmeric/40 p-10 text-center text-brown/70">
          No matching elements found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCatalog.map((asset) => {
            const customMeta = customAssets[asset.key];
            const isCustom = Boolean(customMeta);
            const activeAnim = getAnimationPreset(asset.key);
            const animClass = ANIMATION_CLASS_MAP[activeAnim] || '';
            const activeUrl = getAssetUrl(asset.key, asset.defaultPath);
            const animLabel =
              ANIMATION_OPTIONS.find((opt) => opt.value === activeAnim)?.labelEn || 'Static';

            return (
              <article
                key={asset.key}
                className="rounded-xl bg-paper border-2 border-turmeric/50 shadow-md overflow-hidden flex flex-col justify-between hover:border-turmeric transition-colors"
              >
                <div>
                  {/* Preview Stage with Checkerboard + Live Animation */}
                  <div className="relative h-44 flex items-center justify-center p-4 overflow-hidden bg-[linear-gradient(45deg,#f3ede0_25%,transparent_25%),linear-gradient(-45deg,#f3ede0_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f3ede0_75%),linear-gradient(-45deg,transparent_75%,#f3ede0_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] bg-ivory border-b border-turmeric/30">
                    <div className="absolute top-2 left-2 flex flex-wrap gap-1.5 z-10">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          isCustom
                            ? 'bg-emerald-deep text-gold-lt'
                            : 'bg-ivory-2 text-brown/80 border border-turmeric/40'
                        }`}
                      >
                        {isCustom ? `Custom v${customMeta.version}` : 'Default'}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          activeAnim !== 'none'
                            ? 'bg-turmeric/25 text-sindoor-deep border border-turmeric/50'
                            : 'bg-ivory-2 text-brown/65'
                        }`}
                      >
                        {animLabel}
                      </span>
                    </div>

                    <SafeImage
                      src={activeUrl}
                      alt={asset.nameEn}
                      className={`max-h-32 w-auto max-w-full object-contain drop-shadow-md ${animClass}`}
                    />
                  </div>

                  {/* Card Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-headline text-title-md text-emerald-ink font-bold leading-snug">
                          {asset.nameBn}
                        </h3>
                        <p className="font-title text-base font-semibold text-sindoor-deep">
                          {asset.nameEn}
                        </p>
                      </div>
                      <code className="text-[11px] bg-ivory-2 border border-turmeric/30 px-1.5 py-0.5 rounded text-brown/75">
                        {asset.key}
                      </code>
                    </div>
                    <p className="text-xs text-brown/75 mt-1.5">
                      {lang === 'bn' ? asset.sectionBn : asset.sectionEn}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-4 pb-4 pt-1 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEditor(asset)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-deep text-paper text-xs font-bold hover:bg-light-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      upload
                    </span>
                    <span>{isCustom ? 'Replace / Edit' : 'Upload Image'}</span>
                  </button>

                  {isCustom &&
                    (confirmResetKey === asset.key ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={resettingKey === asset.key}
                          onClick={() => handleResetAsset(asset)}
                          className="px-2.5 py-2 rounded-lg bg-sindoor text-paper text-xs font-bold cursor-pointer hover:bg-sindoor-deep"
                        >
                          {resettingKey === asset.key ? '...' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResetKey(null)}
                          className="px-2 py-2 rounded-lg bg-ivory-2 text-brown text-xs font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmResetKey(asset.key)}
                        className="px-3 py-2 rounded-lg border border-sindoor/50 text-sindoor text-xs font-bold hover:bg-sindoor/10 transition-colors cursor-pointer"
                      >
                        Reset
                      </button>
                    ))}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* BACKGROUND REMOVAL & ANIMATION STUDIO MODAL */}
      {activeAsset && (
        <div
          className="fixed inset-0 z-[80] bg-emerald-ink/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${activeAsset.nameEn}`}
        >
          <div className="w-full max-w-4xl bg-paper border-2 border-turmeric rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-emerald-deep text-paper px-5 py-4 border-b-2 border-turmeric flex items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-title-lg text-gold-lt font-bold">
                  {activeAsset.nameBn} · {activeAsset.nameEn}
                </h2>
                <p className="text-xs text-paper/80">
                  {activeAsset.sectionEn} ({activeAsset.key})
                </p>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                aria-label="Close upload studio"
                className="w-9 h-9 rounded-full bg-emerald-ink/70 text-gold-lt hover:text-paper flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-5 overflow-y-auto space-y-5">
              {/* File Input Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-ivory border border-turmeric/40 rounded-xl p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    className="hidden"
                    onChange={(e) => handleFileSelected(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-deep text-paper text-sm font-bold hover:bg-light-primary cursor-pointer shadow"
                  >
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      add_photo_alternate
                    </span>
                    <span>{sourceImg ? 'Choose Different Image' : 'Upload New Image'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadBuiltInAsset}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-turmeric text-emerald-ink bg-paper text-xs sm:text-sm font-semibold hover:bg-ivory-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      auto_fix_high
                    </span>
                    <span>Load &amp; Re-Process Current</span>
                  </button>
                </div>

                {processed && (
                  <span className="text-xs font-medium text-emerald-ink bg-emerald-deep/10 px-3 py-1.5 rounded-full">
                    {processed.width} × {processed.height} px · {Math.round(processed.byteSize / 1024)} KB PNG
                  </span>
                )}
              </div>

              {processingError && (
                <div className="rounded-lg bg-sindoor/10 border border-sindoor/40 text-sindoor-deep px-4 py-2.5 text-sm">
                  {processingError}
                </div>
              )}

              {/* Previews Grid */}
              {sourcePreviewUrl && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Original + Eyedropper */}
                  <div className="rounded-xl border border-turmeric/40 bg-ivory p-3 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-brown/80">
                        1. Original (Click bg color to sample)
                      </span>
                      {pickedColor && (
                        <button
                          type="button"
                          onClick={() => setPickedColor(null)}
                          className="text-xs text-sindoor underline cursor-pointer"
                        >
                          Auto-Detect Corners
                        </button>
                      )}
                    </div>
                    <div className="relative h-60 flex items-center justify-center bg-white rounded-lg border border-turmeric/30 overflow-hidden p-2">
                      <img
                        src={sourcePreviewUrl}
                        alt="Original uploaded preview"
                        onClick={handleEyedropperClick}
                        title="Click any background pixel to sample its color"
                        className="max-h-full max-w-full object-contain cursor-crosshair"
                      />
                    </div>
                    {processed && (
                      <div className="mt-2 flex items-center gap-2 text-xs text-brown/75">
                        <span>Target BG color:</span>
                        <span
                          className="w-4 h-4 rounded border border-brown/30 inline-block"
                          style={{
                            backgroundColor: `rgb(${processed.sampledColor.r},${processed.sampledColor.g},${processed.sampledColor.b})`,
                          }}
                        />
                        <span>
                          rgb({processed.sampledColor.r}, {processed.sampledColor.g},{' '}
                          {processed.sampledColor.b})
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Processed Transparent + Live Animation */}
                  <div className="rounded-xl border border-turmeric/40 bg-ivory p-3 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-ink">
                        2. Transparent Cutout + Live Animation
                      </span>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer">
                        <input
                          type="checkbox"
                          checked={previewAnimate}
                          onChange={(e) => setPreviewAnimate(e.target.checked)}
                        />
                        <span>Animate</span>
                      </label>
                    </div>
                    <div className="relative h-60 flex items-center justify-center rounded-lg border border-turmeric/30 overflow-hidden p-4 bg-[linear-gradient(45deg,#e8e0cf_25%,transparent_25%),linear-gradient(-45deg,#e8e0cf_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e8e0cf_75%),linear-gradient(-45deg,transparent_75%,#e8e0cf_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] bg-paper">
                      {processed && (
                        <img
                          src={processed.dataUrl}
                          alt="Processed transparent preview"
                          className={`max-h-44 max-w-full w-auto h-auto object-contain drop-shadow-md ${liveStudioAnimClass}`}
                        />
                      )}
                    </div>
                    <p className="mt-2 text-xs text-brown/75">
                      Checkerboard indicates removed transparent areas.
                    </p>
                  </div>
                </div>
              )}

              {/* Background Removal & Animation Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-ivory-2/70 border border-turmeric/40 rounded-xl p-4">
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-ink">
                    Background Removal Mode
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'edge-flood', label: 'Smart Edge' },
                        { id: 'chroma-key', label: 'All Color' },
                        { id: 'keep', label: 'Keep Bg' },
                      ] as { id: BgRemovalMode; label: string }[]
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setBgMode(m.id)}
                        className={`px-3 py-2 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                          bgMode === m.id
                            ? 'bg-emerald-deep text-gold-lt border-turmeric'
                            : 'bg-paper text-brown border-turmeric/40'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {bgMode !== 'keep' && (
                    <>
                      <div>
                        <div className="flex justify-between text-xs font-medium mb-1">
                          <span>Color Tolerance</span>
                          <span>{tolerance}</span>
                        </div>
                        <input
                          type="range"
                          min={4}
                          max={95}
                          value={tolerance}
                          onChange={(e) => setTolerance(Number(e.target.value))}
                          className="w-full accent-emerald-deep"
                        />
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-medium mb-1">
                          <span>Edge Smooth / Feather</span>
                          <span>{feather}</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={16}
                          value={feather}
                          onChange={(e) => setFeather(Number(e.target.value))}
                          className="w-full accent-emerald-deep"
                        />
                      </div>
                    </>
                  )}

                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={autoTrim}
                      onChange={(e) => setAutoTrim(e.target.checked)}
                    />
                    <span>Auto-trim empty transparent borders</span>
                  </label>
                </div>

                <div className="space-y-3">
                  <label
                    htmlFor="animPresetSelect"
                    className="block text-xs font-bold uppercase tracking-wider text-emerald-ink"
                  >
                    Animation Motion
                  </label>
                  <select
                    id="animPresetSelect"
                    value={animationPreset}
                    onChange={(e) => setAnimationPreset(e.target.value as AnimationPreset)}
                    className="w-full px-3 py-2 rounded-lg bg-paper border border-turmeric/50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-turmeric"
                  >
                    {ANIMATION_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.labelEn} — {opt.labelBn}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-brown/75 leading-relaxed">
                    <strong>Smart Edge</strong> removes the outer background while keeping white details inside the element (like Topor, Shankha, or Groom attire). Use <strong>All Color</strong> if there are enclosed gaps inside leaves or frames.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 bg-ivory border-t border-turmeric/40 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeEditor}
                className="px-4 py-2 rounded-lg border border-turmeric/50 text-brown text-sm font-semibold hover:bg-ivory-2 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!processed || saving}
                onClick={handlePublishAsset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-deep text-gold-lt border border-turmeric text-sm font-bold shadow hover:bg-light-primary transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  cloud_upload
                </span>
                <span>{saving ? 'Publishing...' : 'Save & Publish Across Devices'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
