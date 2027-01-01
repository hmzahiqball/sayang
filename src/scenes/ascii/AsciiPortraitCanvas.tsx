import { useEffect, useRef, useState } from 'react';
import {
  loadDualPortraitDataset,
  type AsciiCell,
  type DualPortraitDataset,
  type PortraitMode,
} from './silhouetteSampler';

interface AsciiPortraitCanvasProps {
  sourceSrc: string;
  mode: PortraitMode;
  scattered: boolean;
  isMobile: boolean;
  isActive: boolean;
  reducedMotion: boolean;
}

interface GlyphParticle {
  // Target state A (then) and B (now)
  thenCell: AsciiCell | null;
  nowCell: AsciiCell | null;
  // Current rendered position in normalized [0..1] space
  x: number;
  y: number;
  // Pointer displacement spring state (in CSS pixels)
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  // Deterministic organic scatter offset
  scatterX: number;
  scatterY: number;
  phase: number;
}

function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function buildParticles(dataset: DualPortraitDataset): GlyphParticle[] {
  const thenFigures = dataset.then.cells.filter((c) => c.isFigure);
  const nowFigures = dataset.now.cells.filter((c) => c.isFigure);
  const count = Math.max(thenFigures.length, nowFigures.length);
  const particles: GlyphParticle[] = [];

  for (let i = 0; i < count; i++) {
    const thenCell =
      thenFigures.length > 0
        ? thenFigures[Math.floor((i / count) * thenFigures.length)]
        : null;
    const nowCell =
      nowFigures.length > 0
        ? nowFigures[Math.floor((i / count) * nowFigures.length)]
        : null;

    const anchor = nowCell ?? thenCell;
    const angle = hash01(i * 3.17) * Math.PI * 2;
    const radius = 0.08 + hash01(i * 7.91) * 0.34;

    particles.push({
      thenCell,
      nowCell,
      x: anchor ? anchor.nx : 0.5,
      y: anchor ? anchor.ny : 0.5,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      scatterX: Math.cos(angle) * radius,
      scatterY: Math.sin(angle) * radius,
      phase: hash01(i * 11.3) * Math.PI * 2,
    });
  }

  return particles;
}

export function AsciiPortraitCanvas({
  sourceSrc,
  mode,
  scattered,
  isMobile,
  isActive,
  reducedMotion,
}: AsciiPortraitCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<GlyphParticle[]>([]);
  const gridMetaRef = useRef<{ cols: number; rows: number }>({
    cols: isMobile ? 64 : 108,
    rows: isMobile ? 44 : 68,
  });

  // Live animation refs so mode/scattered switches animate smoothly without recreating canvas
  const modeRef = useRef<PortraitMode>(mode);
  const scatteredRef = useRef<boolean>(scattered);
  const morphRef = useRef<number>(mode === 'now' ? 1 : 0);
  const scatterAmountRef = useRef<number>(reducedMotion ? 0 : 0.65);

  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
  }>({ x: -9999, y: -9999, active: false });

  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  modeRef.current = mode;
  scatteredRef.current = scattered;

  // Load and sample the real supplied silhouette artwork
  useEffect(() => {
    let cancelled = false;
    const cols = isMobile ? 64 : 108;
    const rows = isMobile ? 44 : 68;
    gridMetaRef.current = { cols, rows };
    setStatus('loading');

    loadDualPortraitDataset(sourceSrc, cols, rows)
      .then((dataset) => {
        if (cancelled) return;
        particlesRef.current = buildParticles(dataset);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [sourceSrc, isMobile]);

  // Main rendering & interaction loop
  useEffect(() => {
    if (status !== 'ready') return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let rafId = 0;

    const resize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) {
        drawFrame(performance.now(), true);
      }
    });
    resizeObserver.observe(container);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = clientX - rect.left;
      pointerRef.current.y = clientY - rect.top;
      pointerRef.current.active = true;
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        updatePointer(touch.clientX, touch.clientY);
      }
    };

    const handleTouchEnd = () => {
      pointerRef.current.active = false;
    };

    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave, {
      passive: true,
    });
    canvas.addEventListener('touchstart', handleTouchMove, { passive: true });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: true });

    const drawFrame = (timeMs: number, instant = false) => {
      const t = timeMs * 0.001;
      const particles = particlesRef.current;
      const { cols, rows } = gridMetaRef.current;

      // Smooth morph between 'then' (0) and 'now' (1)
      const targetMorph = modeRef.current === 'now' ? 1 : 0;
      const targetScatter = scatteredRef.current ? 1 : 0;

      if (instant) {
        morphRef.current = targetMorph;
        scatterAmountRef.current = targetScatter;
      } else {
        morphRef.current += (targetMorph - morphRef.current) * 0.085;
        scatterAmountRef.current +=
          (targetScatter - scatterAmountRef.current) * 0.065;
      }

      const morph = morphRef.current;
      const scatter = scatterAmountRef.current;

      // Clear obsidian darkroom plate
      ctx.fillStyle = '#0c0c0b';
      ctx.fillRect(0, 0, width, height);

      // Compute centered portrait aspect box so silhouettes never stretch
      const padX = width * (isMobile ? 0.05 : 0.09);
      const padY = height * (isMobile ? 0.05 : 0.07);
      const availW = width - padX * 2;
      const availH = height - padY * 2;
      // Source panel aspect ratio is roughly 0.86 : 1 (portrait-ish square)
      const targetAspect = 0.88;
      let drawW = availW;
      let drawH = drawW / targetAspect;
      if (drawH > availH) {
        drawH = availH;
        drawW = drawH * targetAspect;
      }
      const originX = (width - drawW) * 0.5;
      const originY = (height - drawH) * 0.5;

      // Subtle archival registration grid dots in the background
      ctx.fillStyle = 'rgba(243, 239, 230, 0.045)';
      const bgStepX = drawW / 18;
      const bgStepY = drawH / 14;
      for (let gx = 0; gx <= 18; gx++) {
        for (let gy = 0; gy <= 14; gy++) {
          ctx.fillRect(originX + gx * bgStepX, originY + gy * bgStepY, 1, 1);
        }
      }

      // Compute crisp monospace glyph size fitted to the grid
      const cellW = drawW / cols;
      const cellH = drawH / rows;
      const fontSize = Math.max(8, Math.min(cellH * 1.18, cellW * 1.55));
      ctx.font = `500 ${fontSize.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const pointer = pointerRef.current;
      const radius = isMobile ? 74 : 112;
      const radiusSq = radius * radius;
      const maxPush = isMobile ? 10 : 14;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const from = p.thenCell;
        const to = p.nowCell;

        // Per-particle staggered morph for organic flow
        const localMorph = Math.max(
          0,
          Math.min(1, (morph * 1.25 - (p.phase / (Math.PI * 2)) * 0.25))
        );
        // Smoothstep easing
        const easedMorph =
          localMorph * localMorph * (3 - 2 * localMorph);

        const fromX = from ? from.nx : 0.5;
        const fromY = from ? from.ny : 0.5;
        const toX = to ? to.nx : 0.5;
        const toY = to ? to.ny : 0.5;

        // Interpolate normalized target position + organic scatter drift
        const baseNx = fromX + (toX - fromX) * easedMorph + p.scatterX * scatter;
        const baseNy = fromY + (toY - fromY) * easedMorph + p.scatterY * scatter;

        // Subtle breathing micro-drift (disabled when reducedMotion)
        const driftX = reducedMotion
          ? 0
          : Math.sin(t * 0.9 + p.phase) * (0.45 + scatter * 3.5);
        const driftY = reducedMotion
          ? 0
          : Math.cos(t * 0.75 + p.phase * 1.3) * (0.45 + scatter * 3.5);

        const px = originX + baseNx * drawW + driftX;
        const py = originY + baseNy * drawH + driftY;

        // Pointer spring repulsion
        let pointerBoost = 0;
        if (!reducedMotion && pointer.active) {
          const dx = px + p.dx - pointer.x;
          const dy = py + p.dy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * (1 - dist / radius);
            const push = force * maxPush;
            p.vx += (dx / dist) * push * 0.16;
            p.vy += (dy / dist) * push * 0.16;
            pointerBoost = force;
          }
        }

        // Spring return & damping
        if (!reducedMotion) {
          p.vx += -p.dx * 0.11;
          p.vy += -p.dy * 0.11;
          p.vx *= 0.78;
          p.vy *= 0.78;
          p.dx += p.vx;
          p.dy += p.vy;
        } else {
          p.dx = 0;
          p.dy = 0;
        }

        // Choose active cell attributes based on morph progress
        const activeCell = easedMorph >= 0.5 ? to ?? from : from ?? to;
        if (!activeCell) continue;

        const density = activeCell.density;
        const contour = activeCell.contour;
        const isContour = contour > 0.3;

        // Refined monochromatic luminance:
        // Interior contour lines shine crisp warm ivory; silhouette mass sits in rich tonal silver-gray
        const shimmer = reducedMotion
          ? 0
          : Math.sin(t * 1.4 + p.phase) * 0.04;
        const alpha = isContour
          ? Math.min(1, 0.88 + pointerBoost * 0.12)
          : Math.max(
              0.18,
              Math.min(
                0.92,
                0.22 + density * 0.44 + pointerBoost * 0.34 + shimmer
              )
            );

        if (isContour || pointerBoost > 0.22) {
          ctx.fillStyle = `rgba(245, 242, 235, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(176, 171, 162, ${alpha.toFixed(3)})`;
        }

        ctx.fillText(activeCell.char, px + p.dx, py + p.dy);
      }
    };

    if (reducedMotion) {
      drawFrame(performance.now(), true);
    } else if (isActive) {
      const loop = (now: number) => {
        drawFrame(now, false);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    } else {
      drawFrame(performance.now(), true);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('touchstart', handleTouchMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, [status, isMobile, isActive, reducedMotion, mode, scattered]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/4.35] sm:aspect-[16/11.5] md:aspect-[16/10.5] bg-[var(--color-obsidian)] overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        aria-label={
          mode === 'now'
            ? 'Interactive ASCII portrait of Putra and Salva in the present day'
            : 'Interactive ASCII portrait of Putra and Salva as younger silhouettes'
        }
        className="block h-full w-full cursor-crosshair"
      />

      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-obsidian)]">
          <p className="editorial-kicker-dark">Sampling silhouettes...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-obsidian)] p-6 text-center">
          <p className="editorial-kicker-dark">
            Unable to load source silhouette image.
          </p>
        </div>
      )}
    </div>
  );
}
