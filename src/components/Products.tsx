"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Mail } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import { Reveal, SectionHeading } from "./Reveal";
import { mailto, products, type Product, type ProjectMedia } from "@/content/site";

const SIZES = "(min-width: 768px) 50vw, 100vw";

/** One 3:2 slide. Media is shown whole; gaps take the card colour, or the video's own `bg`. */
function Slide({ item }: { item: ProjectMedia }) {
  if (item.type === "video") {
    return (
      <div className="relative h-full w-full bg-ink-2" style={item.bg ? { background: item.bg } : undefined}>
        <video
          src={item.src}
          poster={item.poster}
          controls
          muted
          playsInline
          preload="metadata"
          aria-label={item.label}
          className="h-full w-full object-contain"
        />
        <span className="accent-bg pointer-events-none absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-ink">
          Demo
        </span>
      </div>
    );
  }
  return (
    <div className="h-full w-full bg-ink-2">
      <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes={SIZES} className="h-full w-full object-contain" />
    </div>
  );
}

/** Horizontally scrollable, snap-aligned media gallery with dots and arrows. */
function Gallery({ media, title }: { media: ProjectMedia[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const many = media.length > 1;

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next === active) return;
    setActive(next);
    // Pause any video that has scrolled out of view.
    el.querySelectorAll("video").forEach((v, i) => {
      if (i !== next) v.pause();
    });
  };
  const go = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const next = Math.min(media.length - 1, Math.max(0, active + dir));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const arrow =
    "absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-ink/80 text-paper opacity-0 backdrop-blur transition-opacity duration-300 hover:bg-ink focus-visible:opacity-100 disabled:pointer-events-none disabled:opacity-0 group-hover/gallery:opacity-100";

  return (
    <div className="group/gallery relative border-b border-line bg-ink-2">
      <div
        ref={track}
        onScroll={many ? onScroll : undefined}
        role={many ? "region" : undefined}
        aria-roledescription={many ? "carousel" : undefined}
        aria-label={many ? `${title} media` : undefined}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
      >
        {media.map((item, i) => (
          <div
            key={item.src}
            className="relative aspect-[3/2] w-full shrink-0 snap-center overflow-hidden"
            aria-hidden={many && i !== active}
          >
            <Slide item={item} />
          </div>
        ))}
      </div>

      {many && (
        <>
          <button type="button" aria-label="Previous" onClick={() => go(-1)} disabled={active === 0} className={`${arrow} left-3`}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => go(1)}
            disabled={active === media.length - 1}
            className={`${arrow} right-3`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-ink/80 px-2.5 py-1.5 backdrop-blur">
            {media.map((item, i) => (
              <span
                key={item.src}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "accent-bg w-4" : "w-1.5 bg-paper/40"}`}
              />
            ))}
          </div>
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-paper backdrop-blur">
            {active + 1} / {media.length}
          </span>
        </>
      )}
    </div>
  );
}

function Card({ project, index }: { project: Product; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 22 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 220, damping: 22 });
  const glowX = useTransform(px, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(py, [-0.5, 0.5], ["0%", "100%"]);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <Reveal delay={0.08 * index} className="[perspective:1200px]">
      <motion.article
        ref={ref}
        data-accent={project.accent}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-2 transition-[border-color,box-shadow] duration-300 hover:accent-glow"
      >
        <motion.div
          aria-hidden
          style={{ left: glowX, top: glowY }}
          className="pointer-events-none absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        >
          <div className="accent-bg h-full w-full rounded-full" />
        </motion.div>

        {project.media && project.media.length > 0 && <Gallery media={project.media} title={project.title} />}

        <div className="relative flex h-full flex-col gap-7 p-7 sm:p-9">
          <span className="accent-text text-xs font-semibold uppercase tracking-[0.3em]">{project.category}</span>

          <h3 className="display text-[clamp(2rem,4.2vw,3.4rem)] leading-[0.95] transition-colors duration-300 group-hover:accent-text">
            {project.title}
          </h3>

          <p className="text-base leading-relaxed text-paper/75 sm:text-lg">{project.description}</p>

          <ul className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line bg-ink px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted transition-colors duration-300 group-hover:accent-border group-hover:text-paper"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <a
              href={mailto(`Archflow product: ${project.title}`)}
              className="accent-bg inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-wider text-ink transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Get this automation
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="accent-text inline-flex items-center gap-1.5 rounded-full border border-current px-5 py-3 text-sm font-bold uppercase tracking-wider transition-transform duration-200 hover:-translate-y-0.5"
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Products() {
  return (
    <section id="products" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Products" title="Ready-made automations." accent="magenta" />
        <Reveal delay={0.2}>
          <p className="max-w-sm text-base text-muted sm:text-lg">
            Proven systems, already running in production. We set them up on your accounts and adapt them to your team.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {products.map((p, i) => (
          <Card key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
