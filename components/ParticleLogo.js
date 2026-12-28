'use client';
import { useEffect, useRef } from 'react';
import { useCalm } from './CalmProvider';

// Hero canvas: points of light sampled from the Arabic Karamah wordmark.
// They drift in from scattered positions, settle into the logo, and part gently around the pointer.
export default function ParticleLogo({ src = '/brand/logo-ar-teal.png' }) {
  const ref = useRef(null);
  const { calm } = useCalm();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const still = calm || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let particles = [];
    let dust = [];
    let raf = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999 };
    const img = new Image();
    img.src = src;

    const COLORS = ['7,45,49', '0,88,108', '0,115,165'];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = W < 900;
      const targetW = mobile ? W * 0.78 : Math.min(W * 0.42, 640);
      const scale = targetW / img.width;
      const targetH = img.height * scale;
      const cx = mobile ? W * 0.5 : W * 0.7;
      const cy = mobile ? H * 0.3 : H * 0.4;
      const ox = cx - targetW / 2;
      const oy = cy - targetH / 2;

      const off = document.createElement('canvas');
      off.width = Math.ceil(targetW);
      off.height = Math.ceil(targetH);
      const octx = off.getContext('2d');
      octx.drawImage(img, 0, 0, off.width, off.height);
      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const step = mobile ? 4 : 5;
      const next = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 140) {
            next.push({
              tx: ox + x,
              ty: oy + y,
              x: still ? ox + x : Math.random() * W,
              y: still ? oy + y : Math.random() * H,
              vx: 0,
              vy: 0,
              r: 0.9 + Math.random() * 1.3,
              c: COLORS[Math.random() < 0.72 ? 0 : Math.random() < 0.6 ? 1 : 2],
              a: 0.55 + Math.random() * 0.45,
              ph: Math.random() * Math.PI * 2,
            });
          }
        }
      }
      particles = next;
      dust = Array.from({ length: mobile ? 50 : 110 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.6 + Math.random() * 1.6,
        s: 0.1 + Math.random() * 0.35,
        a: 0.12 + Math.random() * 0.25,
      }));
    };

    let t = 0;
    const frame = () => {
      if (!running) return;
      t += 0.016;
      ctx.clearRect(0, 0, W, H);
      for (const d of dust) {
        if (!still) {
          d.y -= d.s;
          d.x += Math.sin(t + d.r) * 0.15;
          if (d.y < -5) {
            d.y = H + 5;
            d.x = Math.random() * W;
          }
        }
        ctx.fillStyle = `rgba(0,88,108,${d.a})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const p of particles) {
        if (!still) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist2 = dx * dx + dy * dy;
          const R = 110;
          if (dist2 < R * R) {
            const dist = Math.sqrt(dist2) || 1;
            const f = (1 - dist / R) * 2.6;
            p.vx += (dx / dist) * f;
            p.vy += (dy / dist) * f;
          }
          const jx = Math.sin(t * 1.2 + p.ph) * 0.6;
          const jy = Math.cos(t + p.ph) * 0.6;
          p.vx += (p.tx + jx - p.x) * 0.045;
          p.vy += (p.ty + jy - p.y) * 0.045;
          p.vx *= 0.84;
          p.vy *= 0.84;
          p.x += p.vx;
          p.y += p.vy;
        }
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.fillRect(p.x, p.y, p.r * 1.6, p.r * 1.6);
      }
      if (!still) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const host = canvas.parentElement;
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        build();
        if (still) frame();
      }, 150);
    };
    window.addEventListener('resize', onResize);

    const io = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (visible && !running && !still) {
        running = true;
        raf = requestAnimationFrame(frame);
      } else if (!visible) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });

    img.onload = () => {
      build();
      running = true;
      frame();
      io.observe(canvas);
    };

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, [calm, src]);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
