import * as THREE from 'three';

export interface BrushedMetalTextureSet {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  innerStampBumpMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates procedural anisotropic brushed stainless steel textures and the
 * authentic inner-link "STAINLESS STEEL" hallmark stamp seen on Italian charm
 * bracelets. Zero external image dependencies; fully disposable.
 */
export function createBrushedMetalTextures(): BrushedMetalTextureSet {
  // 1. Anisotropic brushed steel roughness & micro-grain bump map
  const size = 256;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (rCtx && bCtx) {
    // Base satin steel roughness (~0.24 -> ~62/255)
    rCtx.fillStyle = 'rgb(64, 64, 64)';
    rCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = 'rgb(128, 128, 128)';
    bCtx.fillRect(0, 0, size, size);

    // Fine directional horizontal brush streaks
    for (let y = 0; y < size; y++) {
      const seed = Math.sin(y * 12.9898) * 43758.5453;
      const rand = seed - Math.floor(seed);
      const streakShade = Math.floor(48 + rand * 38);
      rCtx.fillStyle = `rgb(${streakShade}, ${streakShade}, ${streakShade})`;
      rCtx.fillRect(0, y, size, 1);

      const bumpShade = Math.floor(114 + rand * 28);
      bCtx.fillStyle = `rgb(${bumpShade}, ${bumpShade}, ${bumpShade})`;
      bCtx.fillRect(0, y, size, 1);
    }

    // Subtle micro-scratches for realistic lived-in steel surface
    rCtx.strokeStyle = 'rgba(110, 110, 110, 0.16)';
    bCtx.strokeStyle = 'rgba(95, 95, 95, 0.22)';
    for (let i = 0; i < 42; i++) {
      const x1 = ((i * 73) % size);
      const y1 = ((i * 41) % size);
      const len = 18 + ((i * 19) % 54);
      rCtx.beginPath();
      rCtx.moveTo(x1, y1);
      rCtx.lineTo(x1 + len, y1 + ((i % 3) - 1) * 1.5);
      rCtx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(x1, y1);
      bCtx.lineTo(x1 + len, y1 + ((i % 3) - 1) * 1.5);
      bCtx.stroke();
    }
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.needsUpdate = true;

  // 2. Inner link backing plate "STAINLESS STEEL" debossed hallmark
  const stampCanvas = document.createElement('canvas');
  stampCanvas.width = 256;
  stampCanvas.height = 256;
  const sCtx = stampCanvas.getContext('2d');

  if (sCtx) {
    sCtx.fillStyle = 'rgb(140, 140, 140)';
    sCtx.fillRect(0, 0, 256, 256);

    // Subtle recessed border groove on inner backplate
    sCtx.strokeStyle = 'rgb(96, 96, 96)';
    sCtx.lineWidth = 6;
    sCtx.strokeRect(18, 18, 220, 220);

    // Debossed "STAINLESS / STEEL" text matching reference photo
    sCtx.fillStyle = 'rgb(72, 72, 72)';
    sCtx.font = '600 22px "Inter", sans-serif';
    sCtx.textAlign = 'center';
    sCtx.textBaseline = 'middle';
    sCtx.fillText('STAINLESS', 128, 108);
    sCtx.fillText('STEEL', 128, 146);
  }

  const innerStampBumpMap = new THREE.CanvasTexture(stampCanvas);
  innerStampBumpMap.needsUpdate = true;

  return {
    roughnessMap,
    bumpMap,
    innerStampBumpMap,
    dispose: () => {
      roughnessMap.dispose();
      bumpMap.dispose();
      innerStampBumpMap.dispose();
    },
  };
}
