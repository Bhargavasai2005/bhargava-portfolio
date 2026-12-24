import { useEffect, useRef } from 'react';

interface UniqueBackgroundProps {
  variant?: 'hero' | 'footer';
}

export default function UniqueBackground({ variant = 'hero' }: UniqueBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let t = 0;

    const targetMouse = { x: 0.5, y: 0.45 };
    const mouse = { x: 0.5, y: 0.45 };

    const getAccentVars = () => {
      const s = getComputedStyle(document.documentElement);
      return {
        rgb: s.getPropertyValue('--accent-rgb').trim() || '56, 189, 248',
        a1: s.getPropertyValue('--accent-1').trim() || '#7dd3fc',
        a3: s.getPropertyValue('--accent-3').trim() || '#2563eb',
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouse.x = (e.clientX - rect.left) / rect.width;
      targetMouse.y = (e.clientY - rect.top) / rect.height;
    };

    const drawFrame = () => {
      const { rgb } = getAccentVars();
      mouse.x += (targetMouse.x - mouse.x) * 0.045;
      mouse.y += (targetMouse.y - mouse.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      // 1. Sculpted ambient light wells (aurora depth)
      const cx1 = width * (0.28 + (mouse.x - 0.5) * 0.14);
      const cy1 = height * (variant === 'hero' ? 0.24 : 0.72) + Math.sin(t * 0.5) * 28;
      const g1 = ctx.createRadialGradient(cx1, cy1, 0, cx1, cy1, Math.max(width, height) * 0.52);
      g1.addColorStop(0, `rgba(${rgb}, ${variant === 'hero' ? 0.22 : 0.18})`);
      g1.addColorStop(0.55, `rgba(${rgb}, 0.05)`);
      g1.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const cx2 = width * (0.76 - (mouse.x - 0.5) * 0.1);
      const cy2 = height * (variant === 'hero' ? 0.68 : 0.3) + Math.cos(t * 0.4) * 24;
      const g2 = ctx.createRadialGradient(cx2, cy2, 0, cx2, cy2, Math.max(width, height) * 0.42);
      g2.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
      g2.addColorStop(0.5, `rgba(${rgb}, 0.04)`);
      g2.addColorStop(1, 'rgba(7, 7, 10, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2. Generative topographic signal ribbons (unique signature visual)
      const lineCount = variant === 'hero' ? 18 : 10;
      const baseSpan = variant === 'hero' ? height * 0.72 : height * 0.85;
      const topOffset = variant === 'hero' ? height * 0.18 : height * 0.1;

      for (let i = 0; i < lineCount; i++) {
        const progress = i / Math.max(1, lineCount - 1);
        const yBase = topOffset + progress * baseSpan;
        const distFromCenter = Math.abs(progress - 0.5) * 2;
        const alpha = (1 - distFromCenter * 0.72) * (variant === 'hero' ? 0.26 : 0.18);

        ctx.beginPath();
        const stepX = Math.max(18, Math.floor(width / 72));
        for (let x = 0; x <= width + stepX; x += stepX) {
          const nx = x / Math.max(1, width);
          const dx = nx - mouse.x;
          const dy = yBase / Math.max(1, height) - mouse.y;
          const cursorDist = Math.hypot(dx * 1.15, dy);
          const cursorWarp = Math.exp(-cursorDist * cursorDist * 9) * (dy >= 0 ? 34 : -34);

          const wave =
            Math.sin(nx * 5.2 + t * 0.85 + i * 0.38) * 18 +
            Math.cos(nx * 2.6 - t * 0.55 + i * 0.22) * 12 +
            Math.sin((nx - 0.5) * Math.PI * 2) * 8;

          const y = yBase + wave + cursorWarp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        // Accentuate every 4th ribbon for refined editorial rhythm
        if (i % 4 === 0) {
          ctx.strokeStyle = `rgba(${rgb}, ${alpha * 1.25})`;
          ctx.lineWidth = 1.2;
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.42})`;
          ctx.lineWidth = 0.75;
        }
        ctx.stroke();
      }

      // 3. Soft architectural horizon rings in Hero only
      if (variant === 'hero') {
        const ringCx = width * 0.5 + (mouse.x - 0.5) * 24;
        const ringCy = height * 0.48 + (mouse.y - 0.5) * 18;
        const minDim = Math.min(width, height);

        [0.36, 0.56, 0.78].forEach((scale, idx) => {
          ctx.beginPath();
          ctx.arc(ringCx, ringCy, minDim * scale, 0, Math.PI * 2);
          ctx.strokeStyle =
            idx === 1
              ? `rgba(${rgb}, 0.14)`
              : `rgba(255, 255, 255, 0.045)`;
          ctx.lineWidth = idx === 1 ? 1 : 0.75;
          ctx.stroke();
        });

        // Subtle orbiting pulse dot on middle ring
        const rOrbit = minDim * 0.56;
        const ox = ringCx + Math.cos(t * 0.32) * rOrbit;
        const oy = ringCy + Math.sin(t * 0.32) * rOrbit;
        const dotGrad = ctx.createRadialGradient(ox, oy, 0, ox, oy, 12);
        dotGrad.addColorStop(0, `rgba(${rgb}, 0.9)`);
        dotGrad.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = dotGrad;
        ctx.beginPath();
        ctx.arc(ox, oy, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      t += 0.012;
      drawFrame();
      rafId = requestAnimationFrame(tick);
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', onPointerMove);

    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', onPointerMove);
    };
  }, [variant]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* Subtle SVG editorial grain texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
      {/* Clean edge vignette so text stays razor sharp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(7,7,10,0.88)_100%)]" />
    </div>
  );
}
