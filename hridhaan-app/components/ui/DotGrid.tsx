"use client";

import { useEffect, useRef, useCallback } from "react";

const SYM_SPACING = 15;
const MOUSE_RADIUS = 180;
const LINE_DIST = 55;
const LINE_DIST_SQ = LINE_DIST * LINE_DIST;
const REGION_DETECT_RADIUS = 80;
const SHUFFLE_ORDER = [0, 7, 3, 10, 1, 8, 5, 12, 2, 9, 6, 13, 4, 11];

const SECTORS = [
  { name: "Governed Pipelines", desc: "Orchestrating multi-step AI pipelines for regulated work" },
  { name: "Dual-Use Screening", desc: "Weeks to flag biosecurity risk in a single proposal" },
  { name: "Safety Signal Detection", desc: "Buried in noise across millions of data points" },
  { name: "Adverse Event Triage", desc: "Manual case processing creates a 90-day bottleneck" },
  { name: "Regulatory Submissions", desc: "Cross-checking thousands of pages for one contradiction" },
  { name: "Clinical Data Review", desc: "Statistical reviewers overwhelmed by volume" },
  { name: "Quality & CAPA", desc: "Evidence assembly takes longer than the investigation" },
  { name: "AI Reviewer Support", desc: "Domain-trained AI that reads, reasons and cites like reviewers" },
  { name: "Literature Monitoring", desc: "New publications outpace human review capacity" },
  { name: "Export Control", desc: "Evolving control lists vs. static screening processes" },
  { name: "Labeling Compliance", desc: "Label updates lag months behind new safety data" },
  { name: "Post-Market Surveillance", desc: "Real-world signals lost in unstructured reports" },
  { name: "Manufacturing Deviations", desc: "Batch review and deviation trending still manual" },
  { name: "Audit Trail & GxP", desc: "Compliance documentation assembled by hand, every time" },
];

const NUM_SECTORS = SECTORS.length;
const SECTOR_ARC = (Math.PI * 2) / NUM_SECTORS;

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

function biohazardZone(
  px: number, py: number,
  cx: number, cy: number, size: number
): number {
  const x = (px - cx) / size;
  const y = (py - cy) / size;
  const dist = Math.sqrt(x * x + y * y);

  const lobeR = 0.35;
  const lobeD = 0.28;
  const angles = [-Math.PI / 2, Math.PI / 6, (Math.PI * 5) / 6];

  if (dist < 0.07) return 0;

  const gapWidth = 0.038;
  for (let i = 0; i < 3; i++) {
    const ga = angles[i] + Math.PI;
    const gdx = Math.cos(ga);
    const gdy = Math.sin(ga);
    const proj = x * gdx + y * gdy;
    const perp = Math.abs(x * (-gdy) + y * gdx);
    if (proj > 0.015 && proj < lobeD + lobeR * 0.55 && perp < gapWidth) return 0;
  }

  for (let i = 0; i < 3; i++) {
    const lx = Math.cos(angles[i]) * lobeD;
    const ly = Math.sin(angles[i]) * lobeD;
    const dx = x - lx;
    const dy = y - ly;
    if (Math.sqrt(dx * dx + dy * dy) < lobeR) return i + 1;
  }

  if (dist > 0.56 && dist < 0.65) return 5;
  if (dist < 0.11) return 6;

  return 0;
}

function getSector(px: number, py: number, cx: number, cy: number): number {
  const angle = Math.atan2(py - cy, px - cx);
  const normalized = ((angle + Math.PI) / (Math.PI * 2)) % 1;
  return Math.floor(normalized * NUM_SECTORS);
}

interface Dot {
  bx: number;
  by: number;
  x: number;
  y: number;
  sector: number;
  r: number;
  cr: number;
  cg: number;
  cb: number;
  alpha: number;
  currentAlpha: number;
  glow: boolean;
}

export default function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const dotsRef = useRef<Dot[]>([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const activeSectorRef = useRef<number>(-1);
  const labelOpacityRef = useRef(0);
  const centerRef = useRef({ cx: 0, cy: 0 });
  const autoTimeRef = useRef(0);
  const isHoveringRef = useRef(false);

  const buildGrid = useCallback(() => {
    const { w, h } = sizeRef.current;
    const dots: Dot[] = [];

    const symbolCx = w / 2;
    const symbolCy = h / 2;
    const symbolSize = Math.min(w, h) * 0.72;
    centerRef.current = { cx: symbolCx, cy: symbolCy };

    if (symbolSize < 40) {
      dotsRef.current = dots;
      return;
    }

    const symExtent = symbolSize * 0.78;
    const symLeft = symbolCx - symExtent;
    const symRight = symbolCx + symExtent;
    const symTop = symbolCy - symExtent;
    const symBottom = symbolCy + symExtent;

    const symCols = Math.ceil((symRight - symLeft) / SYM_SPACING) + 1;
    const symRows = Math.ceil((symBottom - symTop) / SYM_SPACING) + 1;
    for (let r = 0; r < symRows; r++) {
      for (let c = 0; c < symCols; c++) {
        const bx = symLeft + c * SYM_SPACING;
        const by = symTop + r * SYM_SPACING;

        const rnd = seededRandom(Math.round(bx), Math.round(by));
        const rnd2 = seededRandom(Math.round(bx) + 7, Math.round(by) + 13);

        const ox = (rnd - 0.5) * SYM_SPACING * 0.6;
        const oy = (rnd2 - 0.5) * SYM_SPACING * 0.6;
        const fx = bx + ox;
        const fy = by + oy;

        const zone = biohazardZone(fx, fy, symbolCx, symbolCy, symbolSize);
        if (zone === 0) continue;

        const rnd3 = seededRandom(Math.round(bx) + 31, Math.round(by) + 47);
        if (rnd3 < 0.30) continue;

        const sector = getSector(fx, fy, symbolCx, symbolCy);

        const angle = Math.atan2(fy - symbolCy, fx - symbolCx);
        const angleIdx = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * PALETTE.length);
        const baseIdx = (angleIdx + Math.floor(rnd * 4)) % PALETTE.length;
        const [cr, cg, cb] = PALETTE[baseIdx];

        const dist = Math.sqrt((fx - symbolCx) ** 2 + (fy - symbolCy) ** 2) / symbolSize;

        let dotR: number;
        let glow = false;
        if (rnd3 > 0.97) { dotR = 10 + rnd * 4; glow = true; }
        else if (rnd3 > 0.93) { dotR = 6 + rnd * 3; glow = true; }
        else if (rnd3 > 0.82) { dotR = 3.5 + rnd * 2; }
        else if (rnd3 > 0.55) { dotR = 2 + rnd * 1.5; }
        else { dotR = 1 + rnd * 1; }

        if (dist < 0.2) dotR *= 1.3;

        const alpha = 0.55 + rnd * 0.4;

        dots.push({ bx: fx, by: fy, x: fx, y: fy, sector, r: dotR, cr, cg, cb, alpha, currentAlpha: alpha, glow });
      }
    }

    dotsRef.current = dots;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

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
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    const draw = () => {
      const { w, h } = sizeRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      ctx.clearRect(0, 0, w, h);

      const dots = dotsRef.current;
      const { cx: sCx, cy: sCy } = centerRef.current;

      // Detect hovered sector or auto-rotate
      let cursorSector = -1;
      let minDist = REGION_DETECT_RADIUS;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.bx - mx;
        const dy = d.by - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < minDist) {
          minDist = dist;
          cursorSector = d.sector;
        }
      }

      const cursorOnSymbol = cursorSector >= 0;
      isHoveringRef.current = cursorOnSymbol;

      // Auto-rotate: advance ~3s per sector when cursor is away
      if (!cursorOnSymbol) {
        autoTimeRef.current += 1 / 60;
      }
      const autoIdx = Math.floor(autoTimeRef.current / 3) % SHUFFLE_ORDER.length;
      const autoSector = SHUFFLE_ORDER[autoIdx];
      const activeSector = cursorOnSymbol ? cursorSector : autoSector;

      if (activeSector !== activeSectorRef.current) {
        activeSectorRef.current = activeSector;
        labelOpacityRef.current = 0;
      }
      if (labelOpacityRef.current < 1) {
        labelOpacityRef.current = Math.min(labelOpacityRef.current + 0.07, 1);
      }

      const hoveredSector = activeSector;
      const isHovering = true;

      // Connection lines
      ctx.lineWidth = 0.6;
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (isHovering && a.sector !== hoveredSector && a.currentAlpha < 0.1) continue;
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          if (isHovering && a.sector !== hoveredSector && b.sector !== hoveredSector) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < LINE_DIST_SQ) {
            const lineAlpha = (1 - d / LINE_DIST_SQ) * 0.18;
            const dimFactor = (isHovering && (a.sector !== hoveredSector || b.sector !== hoveredSector)) ? 0.15 : 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${a.cr},${a.cg},${a.cb},${lineAlpha * dimFactor})`;
            ctx.stroke();
          }
        }
      }

      // Dots
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.bx - mx;
        const dy = d.by - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_RADIUS) {
          const force = (1 - dist / MOUSE_RADIUS) * 5;
          const angle = Math.atan2(dy, dx);
          d.x += (d.bx + Math.cos(angle) * force - d.x) * 0.12;
          d.y += (d.by + Math.sin(angle) * force - d.y) * 0.12;
        } else {
          d.x += (d.bx - d.x) * 0.08;
          d.y += (d.by - d.y) * 0.08;
        }

        let targetAlpha: number;
        if (isHovering) {
          targetAlpha = d.sector === hoveredSector ? Math.min(d.alpha * 1.15, 1) : d.alpha * 0.18;
        } else {
          targetAlpha = d.alpha;
        }
        d.currentAlpha += (targetAlpha - d.currentAlpha) * 0.12;

        const proximity = dist < MOUSE_RADIUS ? 1 - dist / MOUSE_RADIUS : 0;
        const r = d.r + proximity * 3;
        const a = Math.min(d.currentAlpha + proximity * 0.15, 1);

        if (a < 0.02) continue;

        if ((d.glow || (proximity > 0.3 && d.r > 3)) && a > 0.15) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, r + 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${d.cr},${d.cg},${d.cb},${a * 0.15})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(d.x, d.y, r + 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${d.cr},${d.cg},${d.cb},${a * 0.25})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.cr},${d.cg},${d.cb},${a})`;
        ctx.fill();

        if (d.r > 4 && a > 0.2) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, r * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${a * 0.4})`;
          ctx.fill();
        }
      }

      // Label card at sector center
      if (isHovering && labelOpacityRef.current > 0.05) {
        const sector = SECTORS[hoveredSector];
        const lo = labelOpacityRef.current;

        // Position label at the angular center of the sector, offset outward
        const sectorAngle = -Math.PI + (hoveredSector + 0.5) * SECTOR_ARC;
        const labelDist = Math.min(w, h) * 0.22;
        const labelX = sCx + Math.cos(sectorAngle) * labelDist;
        const labelY = sCy + Math.sin(sectorAngle) * labelDist;

        const nameSize = Math.max(14, Math.min(w * 0.02, 17));
        const descSize = Math.max(11, Math.min(w * 0.015, 13));

        ctx.font = `600 ${nameSize}px Inter, -apple-system, sans-serif`;
        const nameW = ctx.measureText(sector.name).width;
        ctx.font = `400 ${descSize}px Inter, -apple-system, sans-serif`;
        const descW = ctx.measureText(sector.desc).width;
        const cardW = Math.max(nameW, descW) + 36;
        const cardH = 58;
        const cardX = Math.min(Math.max(labelX - cardW / 2, 8), w - cardW - 8);
        const cardY = Math.min(Math.max(labelY - cardH / 2, 8), h - cardH - 8);

        ctx.globalAlpha = lo;

        ctx.shadowColor = "rgba(0,0,0,0.15)";
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 4;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 10);
        ctx.fillStyle = "rgba(255,255,255,0.96)";
        ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardW, cardH, 10);
        ctx.strokeStyle = "rgba(0,0,0,0.06)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.font = `600 ${nameSize}px Inter, -apple-system, sans-serif`;
        ctx.fillStyle = `rgba(16,16,46,${lo})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(sector.name, cardX + cardW / 2, cardY + 22);

        ctx.font = `400 ${descSize}px Inter, -apple-system, sans-serif`;
        ctx.fillStyle = `rgba(61,64,85,${lo * 0.8})`;
        ctx.fillText(sector.desc, cardX + cardW / 2, cardY + 40);

        ctx.globalAlpha = 1;
        ctx.textAlign = "start";
        ctx.textBaseline = "alphabetic";
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    rafRef.current = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [buildGrid]);

  return (
    <canvas
      ref={canvasRef}
      className="dot-grid"
      aria-hidden="true"
    />
  );
}
