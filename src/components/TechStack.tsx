"use client";

import { useState } from "react";
import {
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { LEVEL_LABELS, skillGroups, type SkillGroup } from "@/data/skills";

const icons: Record<string, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  practices: Layers,
};

// ---------- Radar chart math ----------
const CX = 160;
const CY = 160;
const R = 108;
const N = skillGroups.length;

function point(i: number, r: number): [number, number] {
  const angle = ((-90 + (360 / N) * i) * Math.PI) / 180;
  return [CX + r * Math.cos(angle), CY + r * Math.sin(angle)];
}

function ring(scale: number) {
  return skillGroups.map((_, i) => point(i, R * scale).join(",")).join(" ");
}

function average(group: SkillGroup) {
  return group.items.reduce((sum, s) => sum + s.level, 0) / group.items.length;
}

function levelLabel(avg: number) {
  return LEVEL_LABELS[Math.max(1, Math.min(5, Math.round(avg)))];
}

const averages = skillGroups.map(average);
const totalSkills = skillGroups.reduce((sum, g) => sum + g.items.length, 0);
const strongestIndex = averages.indexOf(Math.max(...averages));

// ---------- Segmented level bar ----------
function Segments({ level }: { level: number }) {
  const reduce = useReducedMotion();

  return (
    <div className="flex gap-1" role="img" aria-label={`${LEVEL_LABELS[level]}, ${level} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          {i < level ? (
            <motion.span
              className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-violet-bright to-cyan-bright"
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.09, ease: "easeOut" }}
            />
          ) : null}
        </span>
      ))}
    </div>
  );
}

// ---------- Radar ----------
function Radar({ activeKey }: { activeKey: string | null }) {
  const reduce = useReducedMotion();
  const shape = averages.map((avg, i) => point(i, R * (avg / 5)).join(",")).join(" ");

  return (
    <svg
      viewBox="-30 10 380 310"
      className="mx-auto w-full max-w-[380px]"
      role="img"
      aria-label="Radar chart of average skill level per category"
    >
      <defs>
        <linearGradient id="radar-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id="radar-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a078ff" />
          <stop offset="100%" stopColor="#4cd7f6" />
        </linearGradient>
      </defs>

      {/* Grid rings */}
      {[0.2, 0.4, 0.6, 0.8, 1].map((s) => (
        <polygon key={s} points={ring(s)} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
      ))}

      {/* Axes */}
      {skillGroups.map((g, i) => {
        const [x, y] = point(i, R);
        const on = activeKey === g.key;
        return (
          <line
            key={g.key}
            x1={CX}
            y1={CY}
            x2={x}
            y2={y}
            stroke={on ? "#4cd7f6" : "rgba(255,255,255,0.09)"}
            strokeWidth={on ? 1.5 : 1}
            style={{ transition: "stroke 0.25s" }}
          />
        );
      })}

      {/* Skill shape */}
      <motion.polygon
        points={shape}
        fill="url(#radar-fill)"
        stroke="url(#radar-stroke)"
        strokeWidth="2"
        strokeLinejoin="round"
        style={{ transformOrigin: `${CX}px ${CY}px`, transformBox: "view-box" }}
        initial={{ scale: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Dots + labels */}
      {skillGroups.map((g, i) => {
        const [dx, dy] = point(i, R * (averages[i] / 5));
        const [lx, ly] = point(i, R + 26);
        const on = activeKey === g.key;
        const anchor = lx < CX - 6 ? "end" : lx > CX + 6 ? "start" : "middle";

        return (
          <g key={g.key}>
            <circle
              cx={dx}
              cy={dy}
              r={on ? 6 : 3.5}
              fill={on ? "#4cd7f6" : "#d0bcff"}
              style={{ transition: "all 0.25s" }}
            />
            {on ? <circle cx={dx} cy={dy} r="11" fill="#4cd7f6" opacity="0.25" /> : null}
            <text
              x={lx}
              y={ly}
              textAnchor={anchor}
              dominantBaseline="middle"
              fontSize="11"
              fontFamily="var(--font-jetbrains-mono), monospace"
              fill={on ? "#4cd7f6" : "#94a3b8"}
              fontWeight={on ? 700 : 500}
              style={{ transition: "fill 0.25s" }}
            >
              {g.short}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Main ----------
export function TechStack() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  return (
    <section
      id="stack"
      className="relative w-full overflow-x-clip px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-12"
    >
      <div
        className="pointer-events-none absolute top-1/4 left-1/4 -z-10 h-[300px] w-[480px] rounded-full bg-violet-bright/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-1/4 -z-10 h-[260px] w-[420px] rounded-full bg-cyan/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            label="TECH STACK"
            title="Skills & Technologies"
            subtitle="What I use to build, grouped by area. The chart on the right shows my average level in each."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Skill cards */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            {skillGroups.map((group, gi) => {
              const Icon = icons[group.key] ?? Layers;
              const on = activeKey === group.key;

              return (
                <Reveal key={group.key} delay={gi * 0.05}>
                  <article
                    onMouseEnter={() => setActiveKey(group.key)}
                    onMouseLeave={() => setActiveKey(null)}
                    onFocus={() => setActiveKey(group.key)}
                    onBlur={() => setActiveKey(null)}
                    className={`glass-card rounded-2xl p-5 transition-all duration-300 ${
                      on ? "border-cyan/50 shadow-[0_0_28px_rgba(6,182,212,0.25)]" : "hover:border-violet/30"
                    }`}
                  >
                    <header className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-300 ${
                            on ? "bg-cyan/20 text-cyan-bright" : "bg-violet/15 text-violet-soft"
                          }`}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </div>
                        <h3 className="font-heading text-lg font-semibold text-text">{group.title}</h3>
                      </div>
                      <span className="rounded-full border border-outline-variant/40 bg-surface-high/60 px-2.5 py-1 font-mono text-[11px] font-semibold text-violet-soft">
                        {String(group.items.length).padStart(2, "0")} skills
                      </span>
                    </header>

                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="rounded-xl border border-outline-variant/30 bg-surface-high/40 p-3 transition-colors hover:border-violet/40"
                        >
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="truncate font-mono text-xs font-semibold text-text">
                              {skill.name}
                            </span>
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-cyan-bright">
                              {LEVEL_LABELS[skill.level]}
                            </span>
                          </div>
                          <Segments level={skill.level} />
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Radar panel */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <aside className="glass-card flex flex-col gap-6 rounded-2xl p-6 lg:sticky lg:top-28">
              <div>
                <h3 className="font-heading text-lg font-semibold text-text">Skills Overview</h3>
                <p className="mt-1 text-sm text-muted">Hover a category to highlight it.</p>
              </div>

              <Radar activeKey={activeKey} />

              <ul className="flex flex-col gap-1.5">
                {skillGroups.map((g, i) => {
                  const on = activeKey === g.key;
                  return (
                    <li
                      key={g.key}
                      onMouseEnter={() => setActiveKey(g.key)}
                      onMouseLeave={() => setActiveKey(null)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 transition-colors ${
                        on ? "bg-cyan/10" : "hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-mono text-xs text-muted">
                        <span
                          className={`h-2 w-2 rounded-full ${on ? "bg-cyan-bright" : "bg-violet-bright"}`}
                          aria-hidden="true"
                        />
                        {g.title}
                      </span>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-text">
                        {levelLabel(averages[i])}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="grid grid-cols-3 gap-3 border-t border-outline-variant/30 pt-5">
                <div>
                  <p className="font-heading text-2xl font-bold text-violet-soft">{totalSkills}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-outline">
                    Technologies
                  </p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-bold text-cyan-bright">{N}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-outline">
                    Categories
                  </p>
                </div>
                <div>
                  <p className="font-heading text-base leading-8 font-bold text-mint-bright">
                    {skillGroups[strongestIndex].short}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-outline">
                    Strongest
                  </p>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}