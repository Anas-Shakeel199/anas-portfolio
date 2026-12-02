"use client";

import { useRef } from "react";
import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { education, experience, type TimelineItem } from "@/data/timeline";

type Accent = "violet" | "cyan";

const accents = {
  violet: {
    iconBox: "bg-violet/15 text-violet-soft",
    dot: "bg-violet-bright",
    period: "text-violet-soft",
    hover: "hover:border-violet/50 hover:shadow-glow-violet",
    line: "from-violet-bright to-cyan-bright",
    bullet: "bg-violet-bright",
  },
  cyan: {
    iconBox: "bg-cyan/10 text-cyan-bright",
    dot: "bg-cyan-bright",
    period: "text-cyan-bright",
    hover: "hover:border-cyan/50 hover:shadow-[0_0_24px_rgba(6,182,212,0.35)]",
    line: "from-cyan-bright to-violet-bright",
    bullet: "bg-cyan-bright",
  },
} as const;

function TimelineColumn({
  heading,
  icon: Icon,
  items,
  accent,
}: {
  heading: string;
  icon: LucideIcon;
  items: TimelineItem[];
  accent: Accent;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const a = accents[accent];

  return (
    <div className="min-w-0">
      <Reveal className="mb-8 flex items-center gap-3">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${a.iconBox}`}>
          <Icon size={20} aria-hidden="true" />
        </div>
        <h3 className="font-heading text-2xl font-semibold text-text">{heading}</h3>
      </Reveal>

      <div ref={ref} className="relative pl-10">
        {/* Peeche ki halki line */}
        <div
          className="absolute top-2 bottom-2 left-[11px] w-0.5 rounded-full bg-white/10"
          aria-hidden="true"
        />
        {/* Scroll ke saath bharti hui gradient line */}
        <motion.div
          className={`absolute top-2 bottom-2 left-[11px] w-0.5 origin-top rounded-full bg-gradient-to-b ${a.line}`}
          style={{ scaleY: reduce ? 1 : scaleY }}
          aria-hidden="true"
        />

        <ol className="flex flex-col gap-8">
          {items.map((item) => (
            <li key={`${item.title}-${item.period}`} className="relative">
              {/* Dot */}
              <motion.span
                className="absolute top-6 -left-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-canvas bg-surface-3"
                initial={{ scale: reduce ? 1 : 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                aria-hidden="true"
              >
                {item.current ? (
                  <span
                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${a.dot}`}
                  />
                ) : null}
                <span className={`relative h-2.5 w-2.5 rounded-full ${a.dot}`} />
              </motion.span>

              {/* Card */}
              <motion.div
                initial={{ opacity: reduce ? 1 : 0, x: reduce ? 0 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <article
                  className={`glass-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${a.hover}`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.1em] ${a.period}`}
                    >
                      {item.period}
                    </span>
                    {item.current ? (
                      <span className="rounded-full border border-mint/40 bg-mint/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-mint-bright">
                        Current
                      </span>
                    ) : null}
                  </div>

                  <h4 className="mt-2 font-heading text-lg font-semibold text-text">{item.title}</h4>
                  <p className="mt-0.5 text-sm text-muted">
                    {item.org}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>

                  {item.description ? (
                    <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                  ) : null}

                  {item.points?.length ? (
                    <ul className="mt-3 flex flex-col gap-2">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-muted">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${a.bullet}`}
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.tags?.length ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-outline-variant/40 bg-surface-high/60 px-2.5 py-1 font-mono text-xs text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function Journey() {
  const hasExperience = experience.length > 0;
  const hasEducation = education.length > 0;
  if (!hasExperience && !hasEducation) return null;

  return (
    <section
      id="journey"
      className="relative w-full overflow-x-clip px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-12"
    >
      <div
        className="pointer-events-none absolute top-1/3 right-0 -z-10 h-[320px] w-[480px] rounded-full bg-cyan/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            label="MY JOURNEY"
            title="Experience & Education"
            subtitle="The path that shaped how I build."
          />
        </Reveal>

        <div
          className={`grid grid-cols-1 gap-14 ${
            hasExperience && hasEducation ? "lg:grid-cols-2 lg:gap-10" : ""
          }`}
        >
          {hasExperience ? (
            <TimelineColumn heading="Experience" icon={Briefcase} items={experience} accent="violet" />
          ) : null}
          {hasEducation ? (
            <TimelineColumn heading="Education" icon={GraduationCap} items={education} accent="cyan" />
          ) : null}
        </div>
      </div>
    </section>
  );
}