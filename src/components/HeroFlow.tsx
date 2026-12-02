"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Animated workflow in the logo's style: start → route → AI agents → verify → output.
 * A pulse travels the path, lighting each node as it passes. The first time it reaches
 * the output box, `onOutput` fires (the hero uses it to type out the headline).
 */

const PATH =
  "M60 110 L320 110 C400 110 400 30 460 30 C520 30 520 110 600 110 C680 110 680 190 740 190 C800 190 800 110 880 110 L1140 110";

const NODES = [
  { x: 60, y: 110, label: "Repetitive work" },
  { x: 320, y: 110, label: "Route" },
  { x: 600, y: 110, label: "AI agents" },
  { x: 880, y: 110, label: "Verify" },
  { x: 1140, y: 110, label: "Output" },
];

const DELAY = 1000; // ms before the first pulse, while the track draws in
const RUN = 2400; // ms for the pulse to cross the whole flow
const PAUSE = 900; // ms the finished flow stays lit before the next pulse

function gearPath(cx: number, cy: number, outer = 36, inner = 27, teeth = 8) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / (teeth * 4);
  for (let i = 0; i < teeth * 4; i++) {
    const r = i % 4 < 2 ? outer : inner;
    const a = i * step - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export function HeroFlow({ onOutput }: { onOutput: () => void }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const outputRef = useRef(onOutput);

  useEffect(() => {
    outputRef.current = onOutput;
  }, [onOutput]);

  useEffect(() => {
    const path = trackRef.current;
    const progress = progressRef.current;
    const dot = dotRef.current;
    if (!path || !progress || !dot) return;

    const L = path.getTotalLength();
    progress.style.strokeDasharray = `${L}`;

    // Static, fully lit flow for reduced motion.
    if (reduce) {
      progress.style.strokeDashoffset = "0";
      nodeRefs.current.forEach((n) => n?.classList.add("is-lit"));
      outputRef.current();
      return;
    }

    // Where along the path each node sits.
    const nodeLens = NODES.map((n) => {
      let best = 0;
      let bestD = Infinity;
      for (let l = 0; l <= L; l += 4) {
        const p = path.getPointAtLength(l);
        const d = (p.x - n.x) ** 2 + (p.y - n.y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = l;
        }
      }
      return best;
    });

    let start: number | null = null;
    let fired = false;
    let raf = 0;

    const tick = (now: number) => {
      if (start === null) start = now;
      const t = now - start - DELAY;
      if (t >= 0) {
        const c = t % (RUN + PAUSE);
        const p = Math.min(1, c / RUN);
        const len = ease(p) * L;
        const pt = path.getPointAtLength(len);
        dot.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
        dot.style.opacity = p < 1 ? "1" : "0";
        progress.style.strokeDashoffset = `${L - len}`;
        nodeLens.forEach((nl, i) => nodeRefs.current[i]?.classList.toggle("is-lit", len >= nl - 8));
        if (!fired && p >= 1) {
          fired = true;
          outputRef.current();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <svg viewBox="0 0 1200 230" className="hero-flow h-auto w-full overflow-visible" role="img" aria-label="An automated workflow: repetitive work is routed, handled by AI agents, verified, and output">
      {/* Track, drawn in on load */}
      <motion.path
        ref={trackRef}
        d={PATH}
        fill="none"
        stroke="var(--color-line)"
        strokeWidth={10}
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Travelled part of the flow */}
      <path
        ref={progressRef}
        d={PATH}
        fill="none"
        stroke="var(--color-lime)"
        strokeWidth={10}
        strokeLinecap="round"
        style={{ strokeDashoffset: 99999 }}
      />

      {/* Direction chevrons, as in the logo */}
      {[
        [190, 110, 0],
        [460, 30, 0],
        [740, 190, 0],
        [1010, 110, 0],
      ].map(([x, y, r]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x - 9} ${y - 14} L${x + 7} ${y} L${x - 9} ${y + 14}`}
          transform={`rotate(${r} ${x} ${y})`}
          fill="none"
          stroke="var(--color-lime)"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      {NODES.map((n, i) => (
        <motion.g
          key={n.label}
          ref={(el) => {
            nodeRefs.current[i] = el;
          }}
          className="flow-node"
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {i === 0 && (
            <>
              <circle className="node-bg" cx={n.x} cy={n.y} r={30} strokeWidth={8} />
              <path d={`M${n.x} ${n.y - 13} L${n.x + 10} ${n.y + 11} L${n.x} ${n.y + 4} L${n.x - 10} ${n.y + 11} Z`} className="node-mark" />
            </>
          )}
          {(i === 1 || i === 3) && (
            <>
              <path className="node-bg" d={`M${n.x} ${n.y - 34} L${n.x + 42} ${n.y} L${n.x} ${n.y + 34} L${n.x - 42} ${n.y} Z`} strokeWidth={8} strokeLinejoin="round" />
              <circle cx={n.x} cy={n.y} r={10} className="node-ring" strokeWidth={2.5} strokeDasharray="5 4" />
            </>
          )}
          {i === 2 && (
            <g className="flow-gear">
              <path className="node-bg" d={gearPath(n.x, n.y)} strokeWidth={7} strokeLinejoin="round" />
              <circle cx={n.x} cy={n.y} r={11} className="node-ring" strokeWidth={7} />
            </g>
          )}
          {i === 4 && (
            <>
              <rect className="node-bg" x={n.x - 32} y={n.y - 32} width={64} height={64} rx={12} strokeWidth={8} />
              <path d={`M${n.x - 13} ${n.y} L${n.x - 4} ${n.y + 9} L${n.x + 14} ${n.y - 10}`} className="node-check" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          )}
          <text x={n.x} y={n.y + (i === 2 ? 72 : 66)} textAnchor="middle" className="flow-label hidden sm:block">
            {n.label}
          </text>
        </motion.g>
      ))}

      {/* The travelling pulse */}
      <g ref={dotRef} style={{ opacity: 0 }}>
        <circle r={20} fill="var(--color-blush-2)" opacity={0.45} />
        <circle r={9} fill="var(--color-lime)" />
      </g>
    </svg>
  );
}
