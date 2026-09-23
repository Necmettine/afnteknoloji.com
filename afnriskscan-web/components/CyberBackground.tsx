"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number; r: number };

export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = () => window.innerWidth < 640;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let raf = 0;

    function spawnNodes() {
      if (isMobile()) {
        nodes = [];
        return;
      }
      const isSmall = width < 1024;
      const cap = isSmall ? 42 : 64;
      const floor = isSmall ? 22 : 28;
      const divisor = isSmall ? 32000 : 24000;
      const density = Math.min(cap, Math.max(floor, Math.floor((width * height) / divisor)));
      nodes = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: 0.6 + Math.random() * 1.1,
      }));
    }

    function resize() {
      const parent = canvas?.parentElement;
      if (!parent || !canvas) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawnNodes();
    }

    function frame() {
      if (!ctx || isMobile()) return;
      ctx.clearRect(0, 0, width, height);

      const linkDist = 120;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      ctx.lineWidth = 0.5;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const alpha = (1 - d2 / linkDistSq) * 0.18;
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion && !document.hidden) {
        raf = requestAnimationFrame(frame);
      }
    }

    function handleVisibility() {
      if (!document.hidden && !reduceMotion && !isMobile()) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    }

    resize();
    frame();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div className="cyber-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="cyber-bg__canvas" />
      <div className="cyber-bg__grid" />
      <div className="cyber-bg__aurora" />
    </div>
  );
}
