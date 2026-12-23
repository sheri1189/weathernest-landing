"use client";

import { useEffect, useRef } from "react";

export type ParticleKind = "rain" | "stars" | "motes" | "embers";

type Dot = { x: number; y: number; size: number; speed: number; phase: number };

const COUNTS: Record<ParticleKind, number> = { rain: 110, stars: 90, motes: 40, embers: 45 };
const TOKENS: Record<ParticleKind, string> = { rain: "--color-cream", stars: "--color-cream", motes: "--color-sun", embers: "--color-sun" };

export function Particles({ kind, className = "" }: { kind: ParticleKind; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const color = getComputedStyle(document.documentElement).getPropertyValue(TOKENS[kind]).trim() || "white";
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;

    const draw = (time: number) => {
      const step = Math.min((time - last) / 16.7 || 1, 3);
      last = time;
      context.clearRect(0, 0, width, height);
      context.fillStyle = color;
      context.strokeStyle = color;
      context.lineWidth = 1.2;
      for (const dot of dots) {
        if (kind === "rain") {
          dot.y += dot.speed * 9 * step;
          dot.x -= dot.speed * 1.1 * step;
          context.globalAlpha = 0.16 + dot.size * 0.12;
          context.beginPath();
          context.moveTo(dot.x, dot.y);
          context.lineTo(dot.x - 2.4, dot.y + 16 * dot.size);
          context.stroke();
        } else {
          if (kind !== "stars") {
            dot.y -= dot.speed * (kind === "embers" ? 0.5 : 0.22) * step;
            dot.x += Math.sin(time / 1600 + dot.phase) * 0.25 * step;
          }
          context.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(time / 1100 + dot.phase));
          context.beginPath();
          context.arc(dot.x, dot.y, dot.size * (kind === "stars" ? 1.1 : 1.8), 0, Math.PI * 2);
          context.fill();
        }
        if (dot.y > height + 20) dot.y = -20;
        if (dot.y < -20) dot.y = height + 20;
        if (dot.x < -20) dot.x = width + 20;
        if (dot.x > width + 20) dot.x = -20;
      }
      context.globalAlpha = 1;
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (still) draw(0);
      else if (visible) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(COUNTS[kind] * Math.min(1, Math.max(0.45, width / 1200)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.5 + Math.random(),
        speed: 0.7 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
      }));
      sync();
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    watcher.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, [kind]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
