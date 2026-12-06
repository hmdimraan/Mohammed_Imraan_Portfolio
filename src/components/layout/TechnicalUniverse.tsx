"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TechnicalUniverseProps {
  activeId: string;
}

type NodeRole = "core" | "frontend" | "api" | "db" | "ai" | "cloud";

interface UniverseNode {
  id: number;
  role: NodeRole;
  clusterIndex: number;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  radius: number;
  phase: number;
}

interface DataPacket {
  from: number;
  to: number;
  t: number;
  speed: number;
  color: "ember" | "crimson" | "warm";
}

interface FloatingLabelSlot {
  text: string;
  xRatio: number;
  yRatio: number;
  driftX: number;
  driftY: number;
  elapsed: number;
  duration: number;
  maxOpacity: number;
  accent: boolean;
}

/**
 * 21 verified technical labels drawn strictly from documented portfolio skills & projects.
 */
const VERIFIED_TECH_LABELS = [
  "React",
  "Angular",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "ASP.NET Core",
  "REST API",
  "MongoDB",
  "SQL Server",
  "PostgreSQL",
  "JWT",
  "Entity Framework",
  "Git",
  "Docker",
  "LLM",
  "RAG",
  "Hybrid Recommendation",
  "Stripe",
  "Cloudinary",
  "Third-Party APIs",
] as const;

// Non-overlapping peripheral viewport zones so background labels stay crisp and legible
const PERIPHERAL_ZONES: { x: number; y: number }[] = [
  { x: 0.08, y: 0.16 },
  { x: 0.82, y: 0.14 },
  { x: 0.06, y: 0.44 },
  { x: 0.86, y: 0.42 },
  { x: 0.11, y: 0.72 },
  { x: 0.81, y: 0.7 },
  { x: 0.48, y: 0.14 },
  { x: 0.46, y: 0.84 },
];

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function pickUniqueLabel(used: Set<string>, exclude?: string): string {
  const candidates = VERIFIED_TECH_LABELS.filter(
    (item) => !used.has(item) && item !== exclude,
  );
  const pool =
    candidates.length > 0
      ? candidates
      : VERIFIED_TECH_LABELS.filter((item) => item !== exclude);
  const index = Math.floor(Math.random() * pool.length);
  return pool[index] ?? VERIFIED_TECH_LABELS[0];
}

/**
 * Continuous, scroll-reactive technical network canvas evolving across all portfolio sections.
 * Displays 5–8 unique cycling technology labels, DPR-capped <= 1.5, pauses on hidden tab,
 * and renders statically under prefers-reduced-motion.
 */
export function TechnicalUniverse({ activeId }: TechnicalUniverseProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeIdRef = useRef<string>(activeId);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let rafId = 0;
    let isPaused = document.hidden;
    let pointerX = width * 0.5;
    let pointerY = height * 0.4;
    let hasPointer = false;
    let scrollProgress = 0;
    let lastTimestamp = performance.now();

    const roles: NodeRole[] = ["core", "frontend", "api", "db", "ai", "cloud"];
    const getTargetNodeCount = (w: number) => (w >= 1024 ? 32 : w >= 640 ? 22 : 15);
    const getTargetLabelCount = (w: number) => (w >= 1024 ? 7 : w >= 640 ? 6 : 5);

    const createNodes = (count: number, w: number, h: number): UniverseNode[] => {
      const list: UniverseNode[] = [];
      for (let i = 0; i < count; i++) {
        const angle = i * 2.3999632;
        const dist = Math.sqrt((i + 0.5) / count);
        const bx = clamp(0.5 + Math.cos(angle) * dist * 0.44, 0.06, 0.94);
        const by = clamp(0.5 + Math.sin(angle) * dist * 0.42, 0.08, 0.92);
        list.push({
          id: i,
          role: roles[i % roles.length],
          clusterIndex: i % 5,
          baseX: bx,
          baseY: by,
          x: bx * w,
          y: by * h,
          targetX: bx * w,
          targetY: by * h,
          radius: i % 5 === 0 ? 3.2 : i % 2 === 0 ? 2.2 : 1.7,
          phase: i * 0.65,
        });
      }
      return list;
    };

    const createLabels = (count: number): FloatingLabelSlot[] => {
      const slots: FloatingLabelSlot[] = [];
      const used = new Set<string>();
      for (let i = 0; i < count; i++) {
        const text = pickUniqueLabel(used);
        used.add(text);
        const zone = PERIPHERAL_ZONES[i % PERIPHERAL_ZONES.length];
        const duration = 9.5 + (i % 4) * 1.8;
        slots.push({
          text,
          xRatio: clamp(zone.x + ((i % 3) - 1) * 0.025, 0.05, 0.86),
          yRatio: clamp(zone.y + ((i % 2) - 0.5) * 0.04, 0.12, 0.86),
          driftX: (i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 6),
          driftY: (i % 3 === 0 ? -1 : 1) * (8 + (i % 2) * 5),
          // Stagger lifecycle progress so 5–7 labels fade naturally at varying phases
          elapsed: (i / count) * duration,
          duration,
          maxOpacity: 0.18 + (i % 3) * 0.055,
          accent: i % 3 === 0,
        });
      }
      return slots;
    };

    let nodes = createNodes(getTargetNodeCount(width), width, height);
    let labelSlots = createLabels(getTargetLabelCount(width));

    const createPackets = (nodeCount: number): DataPacket[] => {
      const packetCount = Math.min(12, Math.max(5, Math.floor(nodeCount * 0.35)));
      const list: DataPacket[] = [];
      for (let i = 0; i < packetCount; i++) {
        list.push({
          from: i % nodeCount,
          to: (i * 3 + 2) % nodeCount,
          t: (i * 0.17) % 1,
          speed: 0.0045 + (i % 4) * 0.0014,
          color: i % 3 === 0 ? "ember" : i % 3 === 1 ? "crimson" : "warm",
        });
      }
      return list;
    };

    let packets = createPackets(nodes.length);

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desiredNodes = getTargetNodeCount(width);
      if (desiredNodes !== nodes.length) {
        nodes = createNodes(desiredNodes, width, height);
        packets = createPackets(nodes.length);
      }

      const desiredLabels = getTargetLabelCount(width);
      if (desiredLabels !== labelSlots.length) {
        labelSlots = createLabels(desiredLabels);
      }
    };

    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      scrollProgress = clamp(window.scrollY / maxScroll, 0, 1);
    };

    const computeTargetsForSection = (sectionId: string, timeSec: number) => {
      const total = nodes.length;
      const cx = width * 0.5;
      const cy = height * 0.5;

      for (let i = 0; i < total; i++) {
        const node = nodes[i];
        const driftX = Math.sin(timeSec * 0.38 + node.phase) * (width * 0.025);
        const driftY = Math.cos(timeSec * 0.32 + node.phase * 1.2) * (height * 0.025);

        switch (sectionId) {
          case "hero": {
            const angle = (i / total) * Math.PI * 2 + timeSec * 0.04;
            const ring = 0.32 + (i % 3) * 0.09;
            node.targetX = cx + Math.cos(angle) * width * ring + driftX * 0.5;
            node.targetY = cy + Math.sin(angle) * height * ring + driftY * 0.5;
            break;
          }
          case "about": {
            const lane = (i % 5) / 4;
            const streamOffset = ((timeSec * 28 + i * 110) % (width + 160)) - 80;
            node.targetX = streamOffset;
            node.targetY = height * (0.16 + lane * 0.68) + driftY * 0.4;
            break;
          }
          case "education": {
            const cols = 5;
            const rows = Math.ceil(total / cols);
            const col = i % cols;
            const row = Math.floor(i / cols);
            node.targetX =
              width * (0.12 + (col / Math.max(1, cols - 1)) * 0.76) + driftX * 0.25;
            node.targetY =
              height * (0.18 + (row / Math.max(1, rows - 1)) * 0.64) + driftY * 0.25;
            break;
          }
          case "experience": {
            const layer = i % 4;
            const lanePos = Math.floor(i / 4) / Math.max(1, Math.ceil(total / 4) - 1);
            node.targetX = width * (0.14 + layer * 0.24) + driftX * 0.45;
            node.targetY =
              height * (0.18 + lanePos * 0.64) + Math.sin(timeSec + layer) * 10;
            break;
          }
          case "projects":
          case "github": {
            const tier = i % 4;
            const rowCount = Math.ceil(total / 4);
            const idxInTier = Math.floor(i / 4);
            const tierX = width * (0.12 + tier * 0.255);
            const tierY =
              height * (0.18 + (idxInTier / Math.max(1, rowCount - 1)) * 0.64);
            node.targetX = tierX + driftX * 0.35;
            node.targetY = tierY + driftY * 0.35;
            break;
          }
          case "skills": {
            const centers = [
              [0.2, 0.28],
              [0.78, 0.26],
              [0.24, 0.72],
              [0.76, 0.74],
              [0.5, 0.5],
            ];
            const [ux, uy] = centers[node.clusterIndex % centers.length];
            const localAngle = i * 1.9 + timeSec * 0.14;
            const rX = width * 0.085;
            const rY = height * 0.085;
            node.targetX = ux * width + Math.cos(localAngle) * rX;
            node.targetY = uy * height + Math.sin(localAngle) * rY;
            break;
          }
          case "leadership": {
            const spokeAngle = (i / total) * Math.PI * 2 - timeSec * 0.05;
            const expand = 0.2 + (((i % 4) + 1) / 4) * 0.26;
            node.targetX = cx + Math.cos(spokeAngle) * width * expand;
            node.targetY = cy + Math.sin(spokeAngle) * height * expand;
            break;
          }
          case "achievements": {
            node.targetX = node.baseX * width + driftX * 0.4;
            node.targetY = node.baseY * height + driftY * 0.4;
            break;
          }
          case "contact": {
            const focusAngle = (i / total) * Math.PI * 2 + timeSec * 0.08;
            const tightRadius = 0.09 + (i % 3) * 0.065;
            node.targetX = cx + Math.cos(focusAngle) * width * tightRadius;
            node.targetY = cy * 0.96 + Math.sin(focusAngle) * height * tightRadius;
            break;
          }
          default: {
            node.targetX = node.baseX * width + driftX;
            node.targetY = node.baseY * height + driftY;
          }
        }
      }
    };

    const drawFrame = (timestampMs: number, staticSnapshot: boolean) => {
      const dtSec = clamp((timestampMs - lastTimestamp) * 0.001, 0, 0.1);
      lastTimestamp = timestampMs;

      const timeSec = timestampMs * 0.001;
      const section = activeIdRef.current || "hero";

      ctx.clearRect(0, 0, width, height);
      computeTargetsForSection(section, staticSnapshot ? 0 : timeSec);

      const smoothing = staticSnapshot ? 1 : 0.045;
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (
          section === "about" &&
          !staticSnapshot &&
          Math.abs(node.x - node.targetX) > width * 0.75
        ) {
          node.x = node.targetX;
        } else {
          node.x = lerp(node.x, node.targetX, smoothing);
        }
        node.y = lerp(node.y, node.targetY, smoothing);

        if (hasPointer && !staticSnapshot) {
          const dx = node.x - pointerX;
          const dy = node.y - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq < 32000 && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / 180) * 0.45;
            node.x += (dx / dist) * push;
            node.y += (dy / dist) * push;
          }
        }
      }

      // Subtle global depth horizon arc responding to scroll progress
      const horizonY = height * (0.28 + scrollProgress * 0.44);
      const bgGlow = ctx.createRadialGradient(
        width * (0.25 + scrollProgress * 0.5),
        horizonY,
        12,
        width * 0.5,
        horizonY,
        Math.max(width, height) * 0.55,
      );
      bgGlow.addColorStop(
        0,
        section === "contact" ? "rgba(249, 115, 22, 0.075)" : "rgba(139, 30, 63, 0.055)",
      );
      bgGlow.addColorStop(0.55, "rgba(249, 115, 22, 0.025)");
      bgGlow.addColorStop(1, "rgba(8, 8, 11, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      // Connect proximate network edges
      const maxEdgeDist = width >= 1024 ? 235 : 175;
      const maxEdgeDistSq = maxEdgeDist * maxEdgeDist;

      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq > maxEdgeDistSq) continue;

          const strength = 1 - Math.sqrt(dSq) / maxEdgeDist;
          const sameCluster =
            section === "skills" && a.clusterIndex === b.clusterIndex;
          const baseAlpha = sameCluster ? 0.24 : 0.12;
          const alpha = strength * baseAlpha;

          ctx.strokeStyle =
            (i + j) % 4 === 0
              ? `rgba(249, 115, 22, ${alpha.toFixed(3)})`
              : (i + j) % 3 === 0
                ? `rgba(139, 30, 63, ${(alpha * 1.15).toFixed(3)})`
                : `rgba(161, 159, 168, ${(alpha * 0.72).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      if (section === "contact") {
        const pulseRadius = staticSnapshot ? 54 : 52 + Math.sin(timeSec * 2.1) * 7;
        ctx.strokeStyle = "rgba(249, 115, 22, 0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.48, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Moving light data packets along active edges
      if (!staticSnapshot) {
        for (let i = 0; i < packets.length; i++) {
          const pkt = packets[i];
          pkt.t += pkt.speed;
          if (pkt.t >= 1) {
            pkt.t = 0;
            pkt.from = pkt.to;
            pkt.to = (pkt.to + 3 + (i % 5)) % nodes.length;
          }
          const a = nodes[pkt.from];
          const b = nodes[pkt.to];
          if (!a || !b) continue;
          const px = lerp(a.x, b.x, pkt.t);
          const py = lerp(a.y, b.y, pkt.t);

          ctx.fillStyle =
            pkt.color === "ember"
              ? "rgba(249, 115, 22, 0.65)"
              : pkt.color === "crimson"
                ? "rgba(219, 68, 108, 0.55)"
                : "rgba(245, 240, 235, 0.55)";
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw network nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const glowAlpha =
          section === "achievements" && i % 3 === 0
            ? 0.65
            : section === "hero" || section === "contact"
              ? 0.45
              : 0.34;

        const isAccent = node.role === "ai" || node.role === "api";
        ctx.fillStyle = isAccent
          ? `rgba(249, 115, 22, ${glowAlpha})`
          : node.role === "db"
            ? `rgba(196, 58, 96, ${glowAlpha})`
            : `rgba(245, 240, 235, ${(glowAlpha * 0.7).toFixed(2)})`;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw 5–7 unique cycling technical labels recycled seamlessly from the 21-item pool
      ctx.font = '10.5px "JetBrains Mono", ui-monospace, monospace';
      const activeUsedSet = new Set(labelSlots.map((s) => s.text));

      for (let i = 0; i < labelSlots.length; i++) {
        const slot = labelSlots[i];
        if (!staticSnapshot) {
          slot.elapsed += dtSec;
          if (slot.elapsed >= slot.duration) {
            activeUsedSet.delete(slot.text);
            const nextText = pickUniqueLabel(activeUsedSet, slot.text);
            activeUsedSet.add(nextText);
            const nextZone =
              PERIPHERAL_ZONES[(i + Math.floor(timeSec)) % PERIPHERAL_ZONES.length];
            slot.text = nextText;
            slot.elapsed = 0;
            slot.duration = 9 + Math.random() * 6;
            slot.xRatio = clamp(nextZone.x + (Math.random() - 0.5) * 0.06, 0.05, 0.85);
            slot.yRatio = clamp(nextZone.y + (Math.random() - 0.5) * 0.06, 0.12, 0.86);
          }
        }

        const progress = staticSnapshot ? 0.5 : clamp(slot.elapsed / slot.duration, 0, 1);
        const alpha = Math.sin(progress * Math.PI) * slot.maxOpacity;
        if (alpha <= 0.01) continue;

        const drawX =
          slot.xRatio * width + (staticSnapshot ? 0 : (progress - 0.5) * slot.driftX);
        const drawY =
          slot.yRatio * height + (staticSnapshot ? 0 : (progress - 0.5) * slot.driftY);

        ctx.fillStyle = slot.accent
          ? `rgba(253, 186, 116, ${alpha.toFixed(3)})`
          : `rgba(161, 159, 168, ${alpha.toFixed(3)})`;
        ctx.fillText(slot.text, drawX, drawY);
      }
    };

    const tick = (now: number) => {
      if (isPaused) {
        rafId = 0;
        return;
      }
      drawFrame(now, false);
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused && !reducedMotion && !rafId) {
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(tick);
      } else if (isPaused && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      hasPointer = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
    };

    resize();
    updateScroll();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reducedMotion) {
      drawFrame(0, true);
    } else if (!isPaused) {
      lastTimestamp = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
