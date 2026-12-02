import { ArrowUpRight, Bot, ShieldCheck, Users, Workflow, type LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";
import { custom, mailto, type ServiceIcon } from "@/content/site";

const icons: Record<ServiceIcon, LucideIcon> = {
  bot: Bot,
  workflow: Workflow,
  users: Users,
  shield: ShieldCheck,
};

/** Burgundy band (the brand banner colour) for custom builds. */
export function Custom() {
  return (
    <section id="custom" className="relative isolate overflow-hidden bg-lime py-28 text-ink sm:py-40">
      {/* Circuit-line decoration, echoing the brand banner */}
      <svg aria-hidden viewBox="0 0 600 160" className="absolute -right-10 top-8 -z-10 w-[min(70vw,640px)] text-ink/25" fill="none">
        <path d="M0 6 L170 6 L260 96 L480 96 L520 56 L600 56" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 20 L160 20 L250 110 L600 110" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="520" cy="56" r="4" fill="currentColor" />
        <circle cx="596" cy="110" r="4" fill="currentColor" />
      </svg>
      <div aria-hidden className="absolute -left-40 bottom-0 -z-10 h-[460px] w-[460px] rounded-full bg-cyan/50 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-blush sm:text-sm">Custom builds</span>
            <h2 className="display mt-4 text-[clamp(2.6rem,6.4vw,6rem)]">{custom.heading}</h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-ink/85 sm:text-xl">{custom.intro}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {custom.services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal key={s.title} delay={0.08 * i} className="h-full">
                <div className="group flex h-full flex-col gap-5 rounded-3xl border border-ink/15 bg-ink/[0.06] p-7 backdrop-blur transition-colors duration-300 hover:border-blush/60 hover:bg-ink/10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lime transition-transform duration-300 group-hover:-rotate-6">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="display text-2xl leading-tight">{s.title}</h3>
                  <p className="text-base leading-relaxed text-ink/75">{s.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-14">
          <a
            href={mailto("Archflow: custom automation")}
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-bold uppercase tracking-wider text-lime transition-all duration-300 hover:-translate-y-0.5 hover:bg-blush"
          >
            Tell us what to automate
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
