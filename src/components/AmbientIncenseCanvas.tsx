"use client";

import React, { useEffect, useRef } from "react";

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  swayAmp: number;
  hue: "gold" | "smoke";
}

export function AmbientIncenseCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const container = canvas.parentElement;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = container.clientWidth;
    let height = container.clientHeight;
    let lastTime = performance.now();

    const maxDpr = 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    const setSize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const areaCount = Math.min(38, Math.max(14, Math.floor((width * height) / 36000)));
    const particles: EmberParticle[] = Array.from({ length: areaCount }, (_, i) => ({
      x: Math.random() * width * 0.65,
      y: Math.random() * height,
      vx: -3 + Math.random() * 6,
      vy: -(10 + Math.random() * 18),
      radius: i % 3 === 0 ? 2.4 + Math.random() * 2.2 : 1.1 + Math.random() * 1.4,
      alpha: 0.18 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      swayAmp: 8 + Math.random() * 16,
      hue: i % 4 === 0 ? "smoke" : "gold",
    }));

    const resizeObserver = new ResizeObserver(() => {
      setSize();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !rafId && !document.hidden) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (isVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += dt * 1.3;
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(p.phase) * p.swayAmp * 0.35) * dt;

        if (p.y < -20) {
          p.y = height + 10;
          p.x = Math.random() * width * 0.65;
        }
        if (p.x < -20) p.x = width * 0.65;
        if (p.x > width) p.x = 0;

        const verticalFade = Math.sin((p.y / Math.max(1, height)) * Math.PI);
        const currentAlpha = Math.max(0, p.alpha * verticalFade);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.hue === "gold"
            ? `rgba(224, 187, 115, ${currentAlpha.toFixed(3)})`
            : `rgba(250, 245, 238, ${(currentAlpha * 0.5).toFixed(3)})`;
        ctx.fill();
      }

      if (isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
