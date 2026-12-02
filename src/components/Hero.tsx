"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { HeroFlow } from "./HeroFlow";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;
const TYPE_MS = 32; // per character
const FULL = site.headlineLead + site.headlineAccent;

/**
 * The hero is a running workflow. When its pulse first reaches the output box,
 * the headline is typed out as the workflow's output, then the rest of the hero fades in.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const yBlob = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 220]);
  const yText = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -80]);

  const [output, setOutput] = useState(false);
  const [typed, setTyped] = useState(0);
  const onOutput = useCallback(() => setOutput(true), []);

  useEffect(() => {
    if (!output || reduce) return;
    const id = setInterval(() => {
      setTyped((n) => {
        if (n >= FULL.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, TYPE_MS);
    return () => clearInterval(id);
  }, [output, reduce]);

  const count = reduce ? FULL.length : typed;
  const done = count >= FULL.length;
  const lead = site.headlineLead.slice(0, count);
  const accent = site.headlineAccent.slice(0, Math.max(0, count - site.headlineLead.length));

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Ambient colour blobs */}
      <motion.div style={{ y: yBlob }} aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -left-[10%] top-[8%] h-[46vw] w-[46vw] max-h-[560px] max-w-[560px] rounded-full bg-blush/70 blur-[110px] animate-float" />
        <div className="absolute right-[-8%] top-[20%] h-[40vw] w-[40vw] max-h-[520px] max-w-[520px] rounded-full bg-blush-2/50 blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[-10%] left-[30%] h-[36vw] w-[36vw] max-h-[460px] max-w-[460px] rounded-full bg-blush/60 blur-[120px] animate-float" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-ink)_85%)]" />
      </motion.div>

      <motion.div style={{ y: yText }} className="mx-auto max-w-7xl px-5 sm:px-8">
        <HeroFlow onOutput={onOutput} />

        <div className="mt-8 sm:mt-10">
          {/* An invisible copy holds the final layout so nothing shifts while typing. */}
          <h1 className="display relative text-[clamp(2.3rem,6.2vw,6rem)] leading-[0.95]">
            <span className="sr-only">{site.headline}</span>
            <span aria-hidden className="invisible">
              {site.headlineLead}
              <span className="pr-[0.06em]">{site.headlineAccent}</span>
            </span>
            <span aria-hidden className="absolute inset-0">
              {lead}
              {accent && <span className="text-gradient pr-[0.06em]">{accent}</span>}
              {output && !done && <span className="caret" />}
            </span>
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={output ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: reduce ? 0 : 0.6, duration: 0.8, ease }}
          className="mt-8 max-w-3xl text-lg font-medium leading-relaxed text-paper/85 sm:text-xl"
        >
          {site.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={output ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ delay: reduce ? 0 : 0.8, duration: 0.8, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={site.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-paper px-7 py-4 text-base font-bold uppercase tracking-wider text-ink transition-all duration-300 hover:bg-lime hover:text-ink hover:shadow-[0_0_60px_-10px_var(--color-lime)]"
          >
            Book a demo
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-7 py-4 text-base font-bold uppercase tracking-wider text-paper transition-all duration-300 hover:border-magenta hover:text-magenta"
          >
            Browse products
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: done ? 1 : 0 }}
          transition={{ duration: 1 }}
          className="mt-16 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-muted"
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4 text-lime" />
          </motion.span>
          Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}
