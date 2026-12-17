"use client";

import { useEffect, useRef, useCallback } from "react";

const SPACING = 42;
const GLOW_RADIUS = 230;
const LINE_DIST = 72;
const LINE_DIST_SQ = LINE_DIST * LINE_DIST;

const PALETTE = [
  [19, 80, 244],
  [0, 160, 200],
  [40, 190, 170],
  [107, 67, 200],
  [180, 40, 180],
  [220, 50, 70],
  [240, 100, 50],
  [230, 160, 30],
  [20, 180, 80],
  [100, 200, 60],
  [60, 120, 220],
  [150, 50, 150],
  [0, 170, 140],
  [200, 80, 120],
  [80, 80, 200],
  [180, 120, 220],
];

function seededRandom(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263 + 1013904223) | 0;
  h = ((h >> 13) ^ h) * 1274126177;
  h = ((h >> 16) ^ h);
  return (h & 0x7fffffff) / 0x7fffffff;
}

interface Dot {
  x: number;
  y: number;
  r: number;
  cr: number;
  cg: number;
  cb: number;
  alpha: number;
  phase: number;
}

export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const dotsRef = useRef<Dot[]>([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const timeRef = useRef(0);

  const buildGrid = useCallback(() => {
    const { w, h } = sizeRef.current;
    const dots: Dot[] = [];
    if (w < 60 || h < 60) {
      dotsRef.current = dots;
      return;
    }

    // Quiet zone where the hero text sits: centered column, upper-middle.
    const qx = w / 2;
    const qy = h * 0.46;
    const qrx = Math.min(w * 0.34, 430);
    const qry = h * 0.42;

    const cols = Math.ceil(w / SPACING) + 1;
    const rows = Math.ceil(h / SPACING) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = c * SPACING;
        const by = r * SPACING;
        const rnd = seededRandom(bx, by);
        const rnd2 = seededRandom(bx + 7, by + 13);
        const rnd3 = seededRandom(bx + 31, by + 47);

        if (rnd3 < 0.38) continue; // sparse

        const x = bx + (rnd - 0.5) * SPACING * 0.9;
        const y = by + (rnd2 - 0.5) * SPACING * 0.9;

        // Dampen dots behind the text block.
        const ex = (x - qx) / qrx;
        const ey = (y - qy) / qry;
        const eDist = ex * ex + ey * ey;
        const damp = eDist < 1 ? 0.35 + 0.65 * eDist : 1;

        const [cr, cg, cb] = PALETTE[Math.floor(rnd * PALETTE.length) % PALETTE.length];

        let dotR: number;
        if (rnd3 > 0.97) dotR = 4 + rnd * 2.5;
        else if (rnd3 > 0.88) dotR = 2.5 + rnd * 1.5;
        else dotR = 1.2 + rnd * 1.2;

        const alpha = (0.12 + rnd2 * 0.16) * damp;

        dots.push({ x, y, r: dotR, cr, cg, cb, alpha, phase: rnd * Math.PI * 2 });
      }
    }

    dotsRef.current = dots;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement!.getBoundingClientRect();
      sizeRef.current = { w: rect.width, h: rect.height };
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      if (reducedMotion) drawFrame();
    };

    const drawFrame = () => {
      const { w, h } = sizeRef.current;
      const t = timeRef.current;
      ctx.clearRect(0, 0, w, h);

      const dots = dotsRef.current;

      // Two slow roaming energy points (Lissajous paths).
      const p1x = w * (0.5 + 0.44 * Math.sin(t * 0.3));
      const p1y = h * (0.5 + 0.42 * Math.sin(t * 0.46 + 1.7));
      const p2x = w * (0.5 + 0.46 * Math.sin(t * 0.37 + 3.1));
      const p2y = h * (0.5 + 0.4 * Math.sin(t * 0.26 + 0.6));

      // Collect dots near either roaming point for lines + brightening.
      const near: { d: Dot; boost: number }[] = [];
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx1 = d.x - p1x;
        const dy1 = d.y - p1y;
        const dx2 = d.x - p2x;
        const dy2 = d.y - p2y;
        const dist = Math.min(
          Math.sqrt(dx1 * dx1 + dy1 * dy1),
          Math.sqrt(dx2 * dx2 + dy2 * dy2)
        );
        if (dist < GLOW_RADIUS) near.push({ d, boost: 1 - dist / GLOW_RADIUS });
      }

      // Faint connection lines among lit dots.
      ctx.lineWidth = 0.6;
      for (let i = 0; i < near.length; i++) {
        const a = near[i];
        for (let j = i + 1; j < near.length; j++) {
          const b = near[j];
          const dx = a.d.x - b.d.x;
          const dy = a.d.y - b.d.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINE_DIST_SQ) {
            const lineAlpha = (1 - d2 / LINE_DIST_SQ) * 0.2 * Math.min(a.boost, b.boost);
            ctx.beginPath();
            ctx.moveTo(a.d.x, a.d.y);
            ctx.lineTo(b.d.x, b.d.y);
            ctx.strokeStyle = `rgba(${a.d.cr},${a.d.cg},${a.d.cb},${lineAlpha})`;
            ctx.stroke();
          }
        }
      }

      // Dots: gentle twinkle + brightening near the roaming points.
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const twinkle = 0.72 + 0.28 * Math.sin(t * 1.1 + d.phase);
        let a = d.alpha * twinkle;
        let r = d.r;

        const dx1 = d.x - p1x;
        const dy1 = d.y - p1y;
        const dx2 = d.x - p2x;
        const dy2 = d.y - p2y;
        const dist = Math.min(
          Math.sqrt(dx1 * dx1 + dy1 * dy1),
          Math.sqrt(dx2 * dx2 + dy2 * dy2)
        );
        if (dist < GLOW_RADIUS) {
          const boost = 1 - dist / GLOW_RADIUS;
          a = Math.min(a + boost * 0.38, 0.65);
          r = d.r + boost * 2.2;
        }

        if (a < 0.015) continue;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.cr},${d.cg},${d.cb},${a})`;
        ctx.fill();
      }
    };

    const loop = () => {
      timeRef.current += 1 / 60;
      drawFrame();
      rafRef.current = requestAnimationFrame(loop);
    };

    resize();
    if (!reducedMotion) {
      rafRef.current = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [buildGrid]);

  return <canvas ref={canvasRef} className="dot-grid" aria-hidden="true" />;
}
