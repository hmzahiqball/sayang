export type PortraitMode = 'then' | 'now';

export interface AsciiCell {
  col: number;
  row: number;
  /** Normalized position [0..1] within the portrait grid */
  nx: number;
  ny: number;
  /** Silhouette body density [0..1] (1 = solid dark silhouette in source) */
  density: number;
  /** Interior white contour highlight [0..1] (hair, hands, bracelet, facial outline) */
  contour: number;
  /** Curated character for resting state */
  char: string;
  /** Whether this cell belongs to the recognizable figure */
  isFigure: boolean;
}

export interface SampledPortrait {
  mode: PortraitMode;
  cols: number;
  rows: number;
  cells: AsciiCell[];
}

/**
 * Editorial character ramps ordered by visual weight.
 * Avoids noisy terminal symbols in favor of balanced typographic halftone density.
 */
const BODY_RAMP = ['·', ':', '-', '+', '=', '*', '%', '#', '@'];
const CONTOUR_CHARS = ['/', '\\', '|', '─', '·', '+', ':'];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load silhouette source: ${src}`));
    img.src = src;
  });
}

/**
 * Samples one half of the split silhouette reference image into an edge-preserving
 * ASCII grid. Both silhouette mass (dark ink) and interior white contour lines
 * (hair, pointing hand, bracelet, peace sign) are extracted so fine details remain
 * crisp and unmistakable.
 */
function samplePanel(
  img: HTMLImageElement,
  mode: PortraitMode,
  cols: number,
  rows: number
): SampledPortrait {
  // Crop each panel away from the center dashed divider line
  const cropStartX = mode === 'then' ? 0.01 : 0.515;
  const cropEndX = mode === 'then' ? 0.485 : 0.99;
  const sx = Math.floor(img.naturalWidth * cropStartX);
  const sw = Math.floor(img.naturalWidth * (cropEndX - cropStartX));
  const sy = 0;
  const sh = img.naturalHeight;

  // Sample at 3x supersampling so thin 1-2px white contour lines are never lost
  const sampleScale = 3;
  const w = cols * sampleScale;
  const h = rows * sampleScale;

  const offscreen = document.createElement('canvas');
  offscreen.width = w;
  offscreen.height = h;
  const ctx = offscreen.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    return { mode, cols, rows, cells: [] };
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

  const { data } = ctx.getImageData(0, 0, w, h);
  const cells: AsciiCell[] = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let darkCount = 0;
      let brightCount = 0;
      let lumSum = 0;
      let gradX = 0;
      let gradY = 0;
      const totalSub = sampleScale * sampleScale;

      for (let dy = 0; dy < sampleScale; dy++) {
        for (let dx = 0; dx < sampleScale; dx++) {
          const px = col * sampleScale + dx;
          const py = row * sampleScale + dy;
          const idx = (py * w + px) * 4;
          const lum =
            (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) /
            255;

          lumSum += lum;
          if (lum < 0.45) darkCount++;
          if (lum > 0.72) brightCount++;

          // Local gradient for contour orientation
          if (dx > 0) {
            const leftIdx = (py * w + (px - 1)) * 4;
            const leftLum = data[leftIdx] / 255;
            gradX += lum - leftLum;
          }
          if (dy > 0) {
            const upIdx = ((py - 1) * w + px) * 4;
            const upLum = data[upIdx] / 255;
            gradY += lum - upLum;
          }
        }
      }

      const avgLum = lumSum / totalSub;
      // Density is high where the source silhouette is black
      const density = Math.max(0, Math.min(1, 1 - avgLum));

      // Interior contour line: cell contains BOTH dark silhouette ink AND bright white outline
      const hasMixedEdge = darkCount > 0 && brightCount > 0;
      const edgeMix = hasMixedEdge
        ? Math.min(darkCount, brightCount) / (totalSub * 0.45)
        : 0;
      const contour = Math.max(0, Math.min(1, edgeMix));

      const isFigure = density > 0.14 || contour > 0.25;

      let char = ' ';
      if (contour > 0.32 && density > 0.12) {
        // Choose directional contour glyph based on local edge angle
        const absX = Math.abs(gradX);
        const absY = Math.abs(gradY);
        if (absX > absY * 1.6) {
          char = '|';
        } else if (absY > absX * 1.6) {
          char = '─';
        } else if (gradX * gradY > 0) {
          char = '\\';
        } else {
          char = '/';
        }
        // Subtle fallback variation for very fine curves
        if (absX + absY < 0.25) {
          char = CONTOUR_CHARS[(col + row) % CONTOUR_CHARS.length];
        }
      } else if (isFigure) {
        // Subtle deterministic dither so large black areas have rich letterpress texture
        const wave =
          Math.sin(col * 0.42 + row * 0.27) * 0.08 +
          (((col * 17 + row * 31) % 7) - 3) * 0.025;
        const shaped = Math.max(0.08, Math.min(0.98, density * 0.86 + wave));
        const rampIdx = Math.min(
          BODY_RAMP.length - 1,
          Math.max(0, Math.floor(shaped * BODY_RAMP.length))
        );
        char = BODY_RAMP[rampIdx];
      }

      cells.push({
        col,
        row,
        nx: cols > 1 ? col / (cols - 1) : 0.5,
        ny: rows > 1 ? row / (rows - 1) : 0.5,
        density,
        contour,
        char,
        isFigure,
      });
    }
  }

  return { mode, cols, rows, cells };
}

export interface DualPortraitDataset {
  then: SampledPortrait;
  now: SampledPortrait;
  cols: number;
  rows: number;
}

/**
 * Loads the supplied silhouette artwork once and extracts both "then" (left)
 * and "now" (right) ASCII portrait matrices.
 */
export async function loadDualPortraitDataset(
  src: string,
  cols: number,
  rows: number
): Promise<DualPortraitDataset> {
  const img = await loadImage(src);
  return {
    then: samplePanel(img, 'then', cols, rows),
    now: samplePanel(img, 'now', cols, rows),
    cols,
    rows,
  };
}
