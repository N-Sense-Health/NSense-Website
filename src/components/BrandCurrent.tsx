import { usePublicMotion } from "../context/PublicMotion";
import { useEffect, useRef } from "react";
import { useInView } from "motion/react";

// Samples the same outline used by Brand.tsx. No external artwork or WebGL dependency.
const polygon = [
  [0, 30],
  [10, 2],
  [21, 2],
  [45, 27],
  [55, 0],
  [66, 0],
  [54, 38],
  [43, 38],
  [19, 14],
  [10, 38],
];
function inside(x: number, y: number) {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const a = polygon[i],
      b = polygon[j];
    if (
      a[1] > y !== b[1] > y &&
      x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]
    )
      hit = !hit;
  }
  return hit;
}
const points: { x: number; y: number; seed: number }[] = [];
for (let y = 0; y <= 38; y += 0.85)
  for (let x = 0; x <= 66; x += 0.85)
    if (inside(x, y))
      points.push({ x, y, seed: Math.sin(x * 19.27 + y * 47.1) * 0.5 + 0.5 });

export default function BrandCurrent({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const visible = useInView(canvas, { amount: 0.05 });
  const reduced = usePublicMotion();
  const pointer = useRef({ x: -1000, y: -1000 });
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const context = el.getContext("2d");
    if (!context) return;
    let width = 1,
      height = 1,
      frame = 0;
    const running = visible && !paused && !reduced;
    const render = (time: number) => {
      const ctx = context;
      const t = running ? time * 0.0004 : 0;
      ctx.clearRect(0, 0, width, height);
      const size = Math.min(width / 82, height / 55),
        left = (width - 66 * size) / 2,
        top = (height - 38 * size) / 2;
      const compact = width < 500;
      points.forEach((point, index) => {
        if (compact && index % 2) return;
        let x = left + point.x * size,
          y = top + point.y * size;
        const ripple = Math.sin(point.x * 0.12 + point.y * 0.13 + t * 2);
        if (running) {
          y += ripple * 3.5;
          x += Math.sin(t + point.y * 0.2) * 2;
          const dx = x - pointer.current.x,
            dy = y - pointer.current.y,
            d = Math.hypot(dx, dy);
          if (d < 100 && d > 0) {
            const push = (1 - d / 100) * 17;
            x += (dx / d) * push;
            y += (dy / d) * push;
          }
        }
        ctx.fillStyle = index % 9 === 0 ? "#f6f5f1" : "#e8ff4f";
        ctx.globalAlpha = 0.28 + point.seed * 0.4 + (ripple + 1) * 0.14;
        ctx.beginPath();
        ctx.arc(
          x,
          y,
          Math.max(0.9, size * 0.19) + (point.seed > 0.9 ? 0.5 : 0),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (running) frame = requestAnimationFrame(render);
    };
    const resize = () => {
      const bounds = el.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = width * dpr;
      el.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) render(0);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    if (running) frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [visible, paused, reduced]);
  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      onPointerMove={(event) => {
        const r = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: event.clientX - r.left,
          y: event.clientY - r.top,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: -1000, y: -1000 };
      }}
    />
  );
}
