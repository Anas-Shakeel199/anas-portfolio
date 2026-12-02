"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Compass,
  Database,
  Layers,
  MessageSquare,
  Rocket,
  Server,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/data/services";

const DURATION = 6000; // milliseconds: har service kitni der dikhe

const icons: Record<string, LucideIcon> = {
  fullstack: Layers,
  ai: Bot,
  api: Server,
  database: Database,
};

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MessageSquare,
    title: "Understand",
    text: "We talk through your idea, your users and your goals, and I write down the requirements.",
  },
  {
    icon: Compass,
    title: "Plan",
    text: "I plan the structure, data model and API before writing the first line of code.",
  },
  {
    icon: Code2,
    title: "Build",
    text: "Clean code built in small steps, so you can review the work as it grows.",
  },
  {
    icon: Rocket,
    title: "Launch & support",
    text: "The app goes live on a real URL, and I stay available for fixes and updates.",
  },
];

export function Services() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovering, setHovering] = useState(false);

  const playing = autoplay && !hovering && !reduce;
  const current = services[active];
  const Icon = icons[current.key] ?? Layers;
  const number = String(active + 1).padStart(2, "0");

  function select(i: number) {
    setActive(i);
    setAutoplay(false); // user ne khud chuna to autoplay band
  }

  const panel: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: reduce ? 0 : 0.07,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
    exit: { opacity: 0, y: reduce ? 0 : -16, transition: { duration: reduce ? 0 : 0.2 } },
  };

  const item: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="services"
      className="relative w-full overflow-x-clip px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-12"
    >
      <div
        className="pointer-events-none absolute top-1/4 left-0 -z-10 h-[320px] w-[480px] rounded-full bg-violet-bright/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-1/3 -z-10 h-[280px] w-[420px] rounded-full bg-cyan/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            label="SERVICES"
            title="What I can build for you"
            subtitle="Pick a service to see what is included."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div
            className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            {/* Left: service list */}
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Services"
              className="flex flex-col gap-3 lg:col-span-5"
            >
              {services.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.key}
                    id={`service-tab-${s.key}`}
                    role="tab"
                    type="button"
                    aria-selected={on}
                    aria-controls="service-panel"
                    onClick={() => select(i)}
                    className={`group relative overflow-hidden rounded-2xl border px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                      on
                        ? "border-violet/50"
                        : "border-white/10 bg-white/5 hover:border-violet/30 hover:bg-white/[0.07]"
                    }`}
                  >
                    {on ? (
                      <motion.span
                        layoutId="service-active"
                        className="absolute inset-0 bg-gradient-to-r from-violet/25 via-violet/10 to-cyan/15"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                      />
                    ) : null}

                    <div className="relative z-10 flex items-center gap-4">
                      <span
                        className={`font-mono text-sm font-semibold transition-colors ${
                          on ? "text-cyan-bright" : "text-outline group-hover:text-muted"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-heading text-base font-semibold transition-colors sm:text-lg ${
                            on ? "text-text" : "text-muted group-hover:text-text"
                          }`}
                        >
                          {s.title}
                        </p>
                        <p className="mt-0.5 hidden truncate text-sm text-outline sm:block">{s.short}</p>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className={`shrink-0 transition-all duration-300 ${
                          on
                            ? "rotate-45 text-cyan-bright"
                            : "text-outline group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Autoplay progress bar */}
                    {on && playing ? (
                      <motion.span
                        key={`progress-${active}`}
                        className="absolute bottom-0 left-0 z-10 h-0.5 w-full origin-left bg-gradient-to-r from-violet-bright to-cyan-bright"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: DURATION / 1000, ease: "linear" }}
                        onAnimationComplete={() => setActive((v) => (v + 1) % services.length)}
                        aria-hidden="true"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Right: detail panel */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.key}
                  id="service-panel"
                  role="tabpanel"
                  aria-labelledby={`service-tab-${current.key}`}
                  variants={panel}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="glass-card relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl p-7 sm:p-9 lg:min-h-[480px]"
                >
                  <div
                    className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-bright/20 blur-[90px]"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute top-2 right-6 select-none font-heading text-[110px] leading-none font-bold text-transparent"
                    style={{ WebkitTextStroke: "1px rgba(255,255,255,0.10)" }}
                    aria-hidden="true"
                  >
                    {number}
                  </span>

                  <motion.div variants={item} className="relative z-10 h-16 w-16">
                    <div
                      className="absolute -inset-2 animate-spin rounded-2xl border border-dashed border-cyan/40 [animation-duration:14s] motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-violet/30 to-cyan/20 text-cyan-bright shadow-glow-violet">
                      <Icon size={28} aria-hidden="true" />
                    </div>
                  </motion.div>

                  <div className="relative z-10 flex flex-col gap-3">
                    <motion.h3
                      variants={item}
                      className="max-w-md font-heading text-2xl font-bold tracking-[-0.01em] text-text sm:text-3xl"
                    >
                      {current.title}
                    </motion.h3>
                    <motion.p variants={item} className="max-w-xl text-base leading-7 text-muted">
                      {current.description}
                    </motion.p>
                  </div>

                  <ul className="relative z-10 flex flex-col gap-3">
                    {current.points.map((point) => (
                      <motion.li
                        key={point}
                        variants={item}
                        className="flex items-start gap-3 text-sm leading-6 text-text"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint-bright">
                          <Check size={12} strokeWidth={3} aria-hidden="true" />
                        </span>
                        {point}
                      </motion.li>
                    ))}
                  </ul>

                  <motion.ul variants={item} className="relative z-10 flex flex-wrap gap-2">
                    {current.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-outline-variant/40 bg-surface-high/60 px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </motion.ul>

                  <motion.div variants={item} className="relative z-10 mt-auto pt-2">
                    <Link
                      href="/contact"
                      className="group/cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-6 py-3 font-heading text-[13px] font-semibold text-canvas shadow-[0_0_30px_rgba(160,120,255,0.4)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
                    >
                      Discuss this service
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover/cta:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* How I work */}
        <div className="mt-24">
          <Reveal>
            <SectionHeading label="PROCESS" title="How I work" />
          </Reveal>

          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
            <div
              className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-white/10 md:block"
              aria-hidden="true"
            >
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-violet-bright to-cyan-bright"
                initial={{ scaleX: reduce ? 1 : 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>

            {STEPS.map((step, i) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 0.12}>
                  <div className="group relative flex flex-col items-start gap-4 md:items-center md:text-center">
                    <motion.div
                      className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-violet/50 bg-canvas text-violet-soft shadow-glow-violet transition-colors group-hover:border-cyan group-hover:text-cyan-bright"
                      initial={{ scale: reduce ? 1 : 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.2 + i * 0.15 }}
                    >
                      <StepIcon size={20} aria-hidden="true" />
                    </motion.div>
                    <div className="flex flex-col gap-1.5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-bright">
                        Step {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="font-heading text-lg font-semibold text-text">{step.title}</h3>
                      <p className="text-sm leading-6 text-muted">{step.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Final CTA */}
        <Reveal className="mt-20">
          <div className="glass-card relative overflow-hidden rounded-3xl px-6 py-10 text-center sm:px-10">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet/15 via-transparent to-cyan/15"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <h3 className="font-heading text-2xl font-bold text-text sm:text-3xl">
                Have a project in mind?
              </h3>
              <p className="max-w-xl text-base leading-7 text-muted">
                Tell me what you want to build and I will get back to you.
              </p>
              <Link
                href="/contact"
                className="group/cta mt-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-7 py-3.5 font-heading text-[13px] font-semibold text-canvas shadow-[0_0_30px_rgba(160,120,255,0.4)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
              >
                Let&apos;s talk
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover/cta:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}