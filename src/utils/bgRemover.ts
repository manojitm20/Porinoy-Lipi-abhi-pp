import type { BgRemovalMode } from '../data/assetRegistry';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface BgRemovalOptions {
  mode: BgRemovalMode;
  tolerance: number; // 0..100
  feather: number; // 0..20
  autoTrim: boolean;
  maxExportPx: number;
  targetColor?: RgbColor | null;
}

export interface ProcessedImageResult {
  dataUrl: string;
  width: number;
  height: number;
  byteSize: number;
  sampledColor: RgbColor;
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode uploaded image file.'));
    };
    img.src = objectUrl;
  });
}

export function sampleBackgroundColor(
  data: Uint8ClampedArray,
  width: number,
  height: number,
): RgbColor {
  const sampleCoords: [number, number][] = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
    [Math.floor(width / 2), 0],
    [Math.floor(width / 2), height - 1],
    [0, Math.floor(height / 2)],
    [width - 1, Math.floor(height / 2)],
  ];

  const opaqueSamples: RgbColor[] = [];
  for (const [x, y] of sampleCoords) {
    const idx = (y * width + x) * 4;
    if (data[idx + 3] > 200) {
      opaqueSamples.push({
        r: data[idx],
        g: data[idx + 1],
        b: data[idx + 2],
      });
    }
  }

  if (opaqueSamples.length === 0) {
    return { r: 255, g: 255, b: 255 };
  }

  // Median-like pick: choose sample closest to the other border samples
  let best = opaqueSamples[0];
  let bestScore = Infinity;
  for (const candidate of opaqueSamples) {
    let totalDist = 0;
    for (const other of opaqueSamples) {
      const dr = candidate.r - other.r;
      const dg = candidate.g - other.g;
      const db = candidate.b - other.b;
      totalDist += Math.sqrt(dr * dr + dg * dg + db * db);
    }
    if (totalDist < bestScore) {
      bestScore = totalDist;
      best = candidate;
    }
  }

  return best;
}

function colorDist(
  r: number,
  g: number,
  b: number,
  target: RgbColor,
): number {
  const dr = r - target.r;
  const dg = g - target.g;
  const db = b - target.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

export function processImageWithBgRemoval(
  img: HTMLImageElement,
  options: BgRemovalOptions,
): ProcessedImageResult {
  const maxDim = Math.max(120, options.maxExportPx || 800);
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height));
  const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
  const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Canvas 2D context is not available.');
  }

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  const sampledColor = options.targetColor ?? sampleBackgroundColor(data, width, height);
  const maxDist = Math.max(4, options.tolerance * 2.55); // scale 0..100 -> ~0..255
  const featherWidth = Math.max(0, options.feather * 2.2);

  if (options.mode === 'edge-flood') {
    const totalPixels = width * height;
    const visited = new Uint8Array(totalPixels);
    const removed = new Uint8Array(totalPixels);
    const queue = new Int32Array(totalPixels);
    let head = 0;
    let tail = 0;

    const tryEnqueue = (idx: number) => {
      if (visited[idx]) return;
      visited[idx] = 1;
      const p = idx * 4;
      if (data[p + 3] <= 12) {
        removed[idx] = 1;
        queue[tail++] = idx;
        return;
      }
      const dist = colorDist(data[p], data[p + 1], data[p + 2], sampledColor);
      if (dist <= maxDist) {
        removed[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < width; x++) {
      tryEnqueue(x);
      tryEnqueue((height - 1) * width + x);
    }
    for (let y = 1; y < height - 1; y++) {
      tryEnqueue(y * width);
      tryEnqueue(y * width + (width - 1));
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % width;
      const y = (idx - x) / width;

      if (x > 0) tryEnqueue(idx - 1);
      if (x < width - 1) tryEnqueue(idx + 1);
      if (y > 0) tryEnqueue(idx - width);
      if (y < height - 1) tryEnqueue(idx + width);
    }

    // Apply alpha removal + smooth fringe feathering on immediate neighbors
    for (let i = 0; i < totalPixels; i++) {
      const p = i * 4;
      if (removed[i]) {
        data[p + 3] = 0;
        continue;
      }
      if (featherWidth > 0 && data[p + 3] > 0) {
        const x = i % width;
        const y = (i - x) / width;
        const touchesRemoved =
          (x > 0 && removed[i - 1]) ||
          (x < width - 1 && removed[i + 1]) ||
          (y > 0 && removed[i - width]) ||
          (y < height - 1 && removed[i + width]);
        if (touchesRemoved) {
          const dist = colorDist(data[p], data[p + 1], data[p + 2], sampledColor);
          if (dist < maxDist + featherWidth) {
            const ratio = Math.max(0, Math.min(1, (dist - maxDist) / featherWidth));
            data[p + 3] = Math.round(data[p + 3] * (0.25 + 0.75 * ratio));
          }
        }
      }
    }
  } else if (options.mode === 'chroma-key') {
    const totalPixels = width * height;
    for (let i = 0; i < totalPixels; i++) {
      const p = i * 4;
      if (data[p + 3] === 0) continue;
      const dist = colorDist(data[p], data[p + 1], data[p + 2], sampledColor);
      if (dist <= maxDist) {
        data[p + 3] = 0;
      } else if (featherWidth > 0 && dist < maxDist + featherWidth) {
        const ratio = (dist - maxDist) / featherWidth;
        data[p + 3] = Math.round(data[p + 3] * ratio);
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);

  let outCanvas = canvas;
  let outWidth = width;
  let outHeight = height;

  if (options.autoTrim) {
    let minX = width;
    let minY = height;
    let maxX = -1;
    let maxY = -1;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const alpha = data[(y * width + x) * 4 + 3];
        if (alpha > 8) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    if (maxX >= minX && maxY >= minY) {
      const pad = 2;
      const sx = Math.max(0, minX - pad);
      const sy = Math.max(0, minY - pad);
      const sw = Math.min(width - sx, maxX - minX + 1 + pad * 2);
      const sh = Math.min(height - sy, maxY - minY + 1 + pad * 2);

      if (sw > 0 && sh > 0 && (sw < width || sh < height)) {
        const trimCanvas = document.createElement('canvas');
        trimCanvas.width = sw;
        trimCanvas.height = sh;
        const trimCtx = trimCanvas.getContext('2d');
        if (trimCtx) {
          trimCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
          outCanvas = trimCanvas;
          outWidth = sw;
          outHeight = sh;
        }
      }
    }
  }

  const dataUrl = outCanvas.toDataURL('image/png');
  const base64Part = dataUrl.split(',')[1] || '';
  const byteSize = Math.floor((base64Part.length * 3) / 4);

  return {
    dataUrl,
    width: outWidth,
    height: outHeight,
    byteSize,
    sampledColor,
  };
}
