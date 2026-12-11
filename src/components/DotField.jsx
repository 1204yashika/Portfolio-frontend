import { useEffect, useRef } from 'react';

const GAP = 26;
const RADIUS = 150;

/** A grid of dots that ripples on its own and scatters away from the cursor. */
export default function DotField({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dots = [], raf = 0, running = false, t = 0;
    const mouse = { x: -9999, y: -9999 };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 0.012;
      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        let tx = 0, ty = 0, glow = 0;
        if (dist < RADIUS) {
          glow = 1 - dist / RADIUS;
          const push = glow * glow * 20;
          tx = (dx / (dist || 1)) * push;
          ty = (dy / (dist || 1)) * push;
        }
        d.ox += (tx - d.ox) * 0.14;
        d.oy += (ty - d.oy) * 0.14;

        let r = 1;
        if (glow > 0.02) {
          ctx.fillStyle = `rgba(212,255,63,${0.2 + glow * 0.8})`;
          r = 1 + glow * 1.6;
        } else {
          const wave = reduce ? 0.3 : (Math.sin(d.x * 0.011 + d.y * 0.007 - t * 1.3) + 1) / 2;
          ctx.fillStyle = `rgba(236,234,228,${0.06 + wave * 0.12})`;
        }
        ctx.beginPath();
        ctx.arc(d.x + d.ox, d.y + d.oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y, ox: 0, oy: 0 });
      }
      draw();
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduce) draw();
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
