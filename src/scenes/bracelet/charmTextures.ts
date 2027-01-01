import * as THREE from 'three';

export type CharmType =
  | 'gemini'
  | 'letter-S'
  | 'letter-P'
  | 'miles-morales'
  | 'spider-gwen';

export interface CharmTextureAtlas {
  map: Record<CharmType, THREE.CanvasTexture>;
  dispose: () => void;
}

function createCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function drawCircularEnamelBase(
  ctx: CanvasRenderingContext2D,
  size: number,
  bgColor: string,
  rimColor: string
) {
  const c = size / 2;
  const r = size * 0.47;

  // Outer metallic bezel ring
  ctx.fillStyle = rimColor;
  ctx.fillRect(0, 0, size, size);

  // Inner enamel circle
  ctx.beginPath();
  ctx.arc(c, c, r * 0.9, 0, Math.PI * 2);
  ctx.fillStyle = bgColor;
  ctx.fill();

  // Subtle inner metallic groove
  ctx.beginPath();
  ctx.arc(c, c, r * 0.88, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 6;
  ctx.stroke();
}

function createGeminiTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = createCanvas(size);
  const c = size / 2;

  drawCircularEnamelBase(ctx, size, '#f4ede8', '#c8a99e');

  // Delicate inner rose-copper ring
  ctx.beginPath();
  ctx.arc(c, c, size * 0.38, 0, Math.PI * 2);
  ctx.strokeStyle = '#9c786e';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Curved "GEMINI" text along top arc
  const label = 'GEMINI';
  ctx.save();
  ctx.fillStyle = '#4a352f';
  ctx.font = '700 34px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const arcRadius = size * 0.31;
  const startAngle = -Math.PI * 0.72;
  const step = (Math.PI * 0.44) / (label.length - 1);
  for (let i = 0; i < label.length; i++) {
    const angle = startAngle + i * step;
    ctx.save();
    ctx.translate(c + Math.cos(angle) * arcRadius, c + Math.sin(angle) * arcRadius);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(label[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();

  // Bold classic Gemini glyph (♊) drawn cleanly with vector strokes
  ctx.strokeStyle = '#3b2924';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';

  // Top & bottom gentle curves
  ctx.beginPath();
  ctx.arc(c, c - 95, 125, Math.PI * 0.33, Math.PI * 0.67);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(c, c + 145, 125, Math.PI * 1.33, Math.PI * 1.67);
  ctx.stroke();

  // Two vertical pillars
  ctx.beginPath();
  ctx.moveTo(c - 30, c - 36);
  ctx.lineTo(c - 30, c + 86);
  ctx.moveTo(c + 30, c - 36);
  ctx.lineTo(c + 30, c + 86);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createLetterTexture(letter: 'S' | 'P'): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = createCanvas(size);
  const c = size / 2;

  drawCircularEnamelBase(ctx, size, '#f5f4f0', '#d0d3d7');

  // Bold metallic-outlined letter matching Putra's real bracelet photo
  ctx.font = '800 265px "Inter", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Outer crisp charcoal/steel outline
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#5a5f66';
  ctx.strokeText(letter, c, c + 12);

  // Inner bright silver-white fill
  const grad = ctx.createLinearGradient(c - 80, c - 120, c + 80, c + 120);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.5, '#e2e5e9');
  grad.addColorStop(1, '#cfd4da');
  ctx.fillStyle = grad;
  ctx.fillText(letter, c, c + 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createMilesMoralesTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = createCanvas(size);
  const c = size / 2;

  // Deep glossy crimson-black Spider-Man / Miles Morales mask
  drawCircularEnamelBase(ctx, size, '#6e0d14', '#b8bcc2');

  const grad = ctx.createRadialGradient(c - 35, c - 45, 25, c, c, size * 0.43);
  grad.addColorStop(0, '#a81922');
  grad.addColorStop(0.55, '#680b12');
  grad.addColorStop(1, '#1b0507');
  ctx.beginPath();
  ctx.arc(c, c, size * 0.42, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle dark web lines radiating from center
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, size * 0.42, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(12, 4, 5, 0.48)';
  ctx.lineWidth = 5;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(c, c + 10);
    ctx.lineTo(c + Math.cos(a) * size * 0.45, c + Math.sin(a) * size * 0.45);
    ctx.stroke();
  }
  for (const ring of [75, 135, 195]) {
    ctx.beginPath();
    ctx.arc(c, c + 10, ring, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Iconic sharp angular Spider eyes (black outline + bright white lenses)
  const drawEye = (dir: -1 | 1) => {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(c + dir * 24, c + 16);
    ctx.quadraticCurveTo(c + dir * 68, c - 46, c + dir * 138, c - 40);
    ctx.quadraticCurveTo(c + dir * 124, c + 36, c + dir * 24, c + 16);
    ctx.closePath();

    ctx.fillStyle = '#f6f6f6';
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#111111';
    ctx.stroke();
    ctx.restore();
  };

  drawEye(-1);
  drawEye(1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSpiderGwenTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = createCanvas(size);
  const c = size / 2;

  // Glossy white/pearl Spider-Gwen mask with signature soft pink/cyan inner hood trim
  drawCircularEnamelBase(ctx, size, '#f4f4f7', '#cfd3d8');

  // Subtle Spider-Gwen dark magenta/pink outer hood crescent
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, size * 0.42, 0, Math.PI * 2);
  ctx.clip();

  // Soft pink-magenta inner hood accent border
  ctx.beginPath();
  ctx.arc(c, c, size * 0.42, 0, Math.PI * 2);
  ctx.lineWidth = 28;
  ctx.strokeStyle = '#e65b9c';
  ctx.stroke();

  // Subtle white mask highlight gradient
  const grad = ctx.createRadialGradient(c - 30, c - 40, 20, c, c, size * 0.38);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.7, '#eef0f5');
  grad.addColorStop(1, '#dce0ea');
  ctx.beginPath();
  ctx.arc(c, c, size * 0.37, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // Delicate cyan/pink subtle web accents on outer hood edge
  ctx.strokeStyle = 'rgba(72, 198, 224, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(c, c, size * 0.37, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Iconic sleek black-framed Spider-Gwen eyes with crisp white lenses
  const drawGwenEye = (dir: -1 | 1) => {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(c + dir * 24, c + 14);
    ctx.quadraticCurveTo(c + dir * 64, c - 48, c + dir * 134, c - 36);
    ctx.quadraticCurveTo(c + dir * 116, c + 34, c + dir * 24, c + 14);
    ctx.closePath();

    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 18;
    ctx.strokeStyle = '#18181b';
    ctx.stroke();

    // Subtle soft magenta-pink inner eye rim
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ec6aa6';
    ctx.stroke();
    ctx.restore();
  };

  drawGwenEye(-1);
  drawGwenEye(1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createCharmTextureAtlas(): CharmTextureAtlas {
  const map: Record<CharmType, THREE.CanvasTexture> = {
    gemini: createGeminiTexture(),
    'letter-S': createLetterTexture('S'),
    'letter-P': createLetterTexture('P'),
    'miles-morales': createMilesMoralesTexture(),
    'spider-gwen': createSpiderGwenTexture(),
  };

  return {
    map,
    dispose: () => {
      Object.values(map).forEach((t) => t.dispose());
    },
  };
}
