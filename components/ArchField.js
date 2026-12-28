'use client';
import { useEffect, useRef } from 'react';
import { useCalm } from './CalmProvider';

// A wall of brand arches. They draw in row by row, breathe slowly,
// and rise and light up around the pointer, like doorways opening as you pass.
export default function ArchField({ className = '' }) {
  const ref = useRef(null);
  const { calm } = useCalm();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, cols = 0, rows = 0, cell = 54, raf = 0, visible = true;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const start = performance.now();
    const lift = new Map(); // smoothed per-arch lift

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = w < 700 ? 38 : 54;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / (cell * 1.25)) + 1;
    };

    const arch = (x, y, aw, ah, progress) => {
      const r = aw / 2;
      ctx.beginPath();
      // Draw legs and curve; progress trims the stroke as it draws in.
      const total = ah * 2 - aw + Math.PI * r;
      ctx.setLineDash([total * progress, total]);
      ctx.moveTo(x, y + ah);
      ctx.lineTo(x, y + r);
      ctx.arc(x + r, y + r, r, Math.PI, 0);
      ctx.lineTo(x + aw, y + ah);
      ctx.stroke();
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      const elapsed = calm ? 99 : (t - start) / 1000;
      const aw = cell * 0.56;
      const baseH = cell * 0.9;
      ctx.lineCap = 'butt';
      for (let r = 0; r < rows; r++) {
        const rowP = Math.max(0, Math.min(1, (elapsed - r * 0.06) / 0.9));
        if (rowP <= 0) continue;
        const ease = 1 - Math.pow(1 - rowP, 3);
        const offset = r % 2 ? cell / 2 : 0;
        for (let c = 0; c < cols; c++) {
          const x = c * cell + offset - cell / 2 + (cell - aw) / 2;
          const y = r * cell * 1.25 + (cell * 1.25 - baseH) / 2;
          const cx = x + aw / 2, cy = y + baseH / 2;
          const d = Math.hypot(cx - pointer.x, cy - pointer.y);
          const near = calm ? 0 : Math.max(0, 1 - d / 240);
          const key = r * 1000 + c;
          const prev = lift.get(key) || 0;
          const cur = prev + (near - prev) * 0.14;
          lift.set(key, cur);
          const breathe = calm ? 0 : (Math.sin(elapsed * 0.8 + c * 0.35 + r * 0.5) + 1) / 2;
          const ah = baseH + cur * cell * 0.5;
          const alpha = 0.07 + breathe * 0.05 + cur * 0.55;
          ctx.lineWidth = aw * (0.2 + cur * 0.08);
          ctx.strokeStyle = cur > 0.05
            ? `rgba(${Math.round(0 + 190 * cur)}, ${Math.round(115 + 110 * cur)}, ${Math.round(165 + 70 * cur)}, ${alpha})`
            : `rgba(249, 248, 242, ${alpha})`;
          arch(x, y - (ah - baseH), aw, ah, ease);
        }
      }
      ctx.setLineDash([]);
      if (!calm && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
    };
    const onLeave = () => { pointer.tx = -9999; pointer.ty = -9999; };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });

    resize();
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [calm]);

  return <canvas ref={ref} className={`arch-field ${className}`} aria-hidden="true" />;
}
