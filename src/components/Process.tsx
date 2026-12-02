"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Check, Cog, Workflow } from "lucide-react";
import { useRef } from "react";
import { Reveal, SectionHeading } from "./Reveal";
import { processSteps } from "@/content/site";

/** Step markers follow the logo: start circle, decision diamond, gear, connected flow, finished box. */
function Marker({ index }: { index: number }) {
  const base = "relative z-10 flex h-14 w-14 items-center justify-center border-[5px] border-lime bg-ink text-lime";
  switch (index) {
    case 0:
      return <span className={`${base} rounded-full`}><span className="h-2.5 w-2.5 rounded-full bg-lime" /></span>;
    case 1:
      return (
        <span className="relative z-10 flex h-11 w-11 rotate-45 items-center justify-center rounded-md border-[5px] border-lime bg-ink">
          <span className="h-2 w-2 bg-lime" />
        </span>
      );
    case 2:
      return <span className={`${base} rounded-2xl`}><Cog className="h-7 w-7 animate-spin-slow" /></span>;
    case 3:
      return <span className={`${base} rounded-full`}><Workflow className="h-6 w-6" /></span>;
    default:
      return <span className={`${base} rounded-xl`}><Check className="h-6 w-6" strokeWidth={3} /></span>;
  }
}

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section id="process" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Process" title="How a build flows." accent="cyan" />
        <Reveal delay={0.2}>
          <p className="max-w-sm text-base text-muted sm:text-lg">
            Every custom build follows the same five steps, so you know where it stands at all times.
          </p>
        </Reveal>
      </div>

      <ol ref={ref} className="relative mt-16 grid gap-12 lg:grid-cols-5 lg:gap-6">
        {/* Connector: vertical on mobile, horizontal on desktop, drawn as you scroll */}
        <div aria-hidden className="absolute left-[27px] top-0 h-full w-[3px] bg-line lg:left-0 lg:top-[27px] lg:h-[3px] lg:w-full" />
        <motion.div
          aria-hidden
          style={{ scaleY: progress, transformOrigin: "top" }}
          className="absolute left-[27px] top-0 h-full w-[3px] bg-lime lg:hidden"
        />
        <motion.div
          aria-hidden
          style={{ scaleX: progress, transformOrigin: "left" }}
          className="absolute left-0 top-[27px] hidden h-[3px] w-full bg-lime lg:block"
        />

        {processSteps.map((s, i) => (
          <li key={s.step} className="relative flex gap-6 lg:flex-col">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center">
              <Marker index={i} />
            </div>
            <Reveal delay={0.1 * i}>
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan">Step {s.step}</span>
              <h3 className="display mt-2 text-4xl sm:text-5xl lg:text-[1.9rem] xl:text-4xl">{s.title}</h3>
              <p className="mt-3 max-w-xs text-base leading-relaxed text-paper/75 sm:text-lg">{s.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
