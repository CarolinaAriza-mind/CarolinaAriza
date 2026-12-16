import { useEffect, useRef } from 'react';

export function CyberGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -1000, y: -1000, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const spacing = 56;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      ctx.lineWidth = 1;

      for (let c = 0; c < cols; c++) {
        const x = c * spacing;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let r = 0; r < rows; r++) {
        const y = r * spacing;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * spacing;
          const y = r * spacing;
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const dist = Math.hypot(dx, dy);

          if (pointer.active && dist < 210) {
            const intensity = 1 - dist / 210;
            ctx.fillStyle = `rgba(0, 240, 255, ${0.15 + intensity * 0.65})`;
            ctx.fillRect(x - 1.5, y - 1.5, 3, 3);

            if (dist < 130) {
              ctx.strokeStyle = `rgba(0, 240, 255, ${intensity * 0.22})`;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          } else {
            const pulse = prefersReducedMotion
              ? 0.08
              : 0.06 + 0.05 * Math.sin(time * 0.0012 + c * 0.6 + r * 0.4);
            ctx.fillStyle = `rgba(148, 163, 184, ${pulse})`;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    };

    resize();
    drawFrame(0);

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
