"use client";

import { useMemo, useState, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/data/projects";
import { site } from "@/data/site";

const hasLink = (url: string) => !!url && url !== "#";

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "preview";
  }
}

// ---------- Mouse spotlight wrapper ----------
function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const glow = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, rgba(160,120,255,0.18), transparent 70%)`;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(-400);
        my.set(-400);
      }}
      className={`glass-card group relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-violet/50 hover:shadow-glow-violet ${className ?? ""}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

// ---------- Browser window mockup ----------
function BrowserFrame({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-canvas/80 shadow-xl">
      <div className="flex items-center gap-3 border-b border-white/10 bg-surface-high/80 px-3 py-2">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-error/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-mint-bright/80" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md bg-canvas/70 px-3 py-1 text-center font-mono text-[10px] text-outline">
          {hasLink(project.liveUrl) ? hostOf(project.liveUrl) : "preview"}
        </div>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes={sizes}
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="bg-grid-dots flex h-full w-full items-center justify-center bg-gradient-to-br from-violet/25 via-surface-2 to-cyan/25">
            <span className="font-heading text-5xl font-bold text-violet-soft/50 transition-transform duration-500 group-hover:scale-110">
              {project.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Buttons ----------
function LiveButton({ href }: { href: string }) {
  if (!hasLink(href)) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-outline-variant/30 px-4 py-2 font-heading text-[13px] font-medium text-outline"
        aria-disabled="true"
      >
        Live Demo (soon)
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-5 py-2 font-heading text-[13px] font-semibold text-canvas shadow-[0_0_20px_rgba(160,120,255,0.35)] transition-[filter,transform] hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
    >
      Live Demo
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

function CodeButton({ href }: { href: string }) {
  if (!hasLink(href)) {
    return (
      <span
        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-full border border-outline-variant/30 px-4 py-2 font-heading text-[13px] font-medium text-outline"
        aria-disabled="true"
      >
        <Code2 size={14} aria-hidden="true" />
        Code (soon)
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-heading text-[13px] font-medium text-text transition-colors hover:border-violet/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
    >
      <Code2 size={14} aria-hidden="true" />
      Code
    </a>
  );
}

// ---------- Project card ----------
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const wide = !!project.featured;
  const number = String(index + 1).padStart(2, "0");
  const shownTags = project.tags.slice(0, wide ? 8 : 5);
  const extra = project.tags.length - shownTags.length;

  return (
    <Spotlight className="h-full">
      <div
        className={
          wide
            ? "grid h-full gap-8 p-5 sm:p-6 lg:grid-cols-2 lg:items-center"
            : "flex h-full flex-col gap-6 p-5 sm:p-6"
        }
      >
        <div className="relative">
          <div
            className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl bg-gradient-to-br from-violet-bright/20 via-transparent to-cyan/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
          <BrowserFrame
            project={project}
            sizes={wide ? "(min-width: 1024px) 45vw, 90vw" : "(min-width: 768px) 45vw, 90vw"}
          />
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col gap-4">
          <span
            className="pointer-events-none absolute -top-3 right-0 select-none font-heading text-6xl font-bold text-transparent"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}
            aria-hidden="true"
          >
            {number}
          </span>

          <div className="flex flex-wrap items-center gap-2 pr-16">
            <span className="rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cyan-bright">
              {project.category}
            </span>
            {project.featured ? (
              <span className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-violet-soft">
                Featured
              </span>
            ) : null}
            {project.badge ? (
              <span className="rounded-full border border-mint/40 bg-mint/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-mint-bright">
                {project.badge}
              </span>
            ) : null}
          </div>

          <h3 className="pr-16 font-heading text-2xl font-semibold text-text">{project.title}</h3>

          <p className={`text-sm leading-7 text-muted ${wide ? "" : "line-clamp-4"}`}>
            {project.description}
          </p>

          <ul className="flex flex-wrap gap-2">
            {shownTags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-outline-variant/40 bg-surface-high/60 px-2.5 py-1 font-mono text-xs text-muted transition-colors group-hover:border-violet/30"
              >
                {tag}
              </li>
            ))}
            {extra > 0 ? (
              <li className="rounded-md border border-outline-variant/40 bg-surface-high/60 px-2.5 py-1 font-mono text-xs text-violet-soft">
                +{extra}
              </li>
            ) : null}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
            <LiveButton href={project.liveUrl} />
            <CodeButton href={project.githubUrl} />
          </div>
        </div>
      </div>
    </Spotlight>
  );
}

// ---------- Section ----------
export function Projects() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState("all");

  const categories = useMemo(() => Array.from(new Set(projects.map((p) => p.category))), []);
  const filters = [{ key: "all", label: "All" }, ...categories.map((c) => ({ key: c, label: c }))];
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  const liveCount = projects.filter((p) => hasLink(p.liveUrl)).length;
  const techCount = new Set(projects.flatMap((p) => p.tags)).size;

  const stats = [
    { value: projects.length, label: "Projects" },
    ...(liveCount > 0 ? [{ value: liveCount, label: "Live" }] : [{ value: categories.length, label: "Categories" }]),
    { value: techCount, label: "Technologies" },
  ];

  return (
    <section
      id="projects"
      className="relative w-full overflow-x-clip px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-12"
    >
      <div
        className="pointer-events-none absolute top-1/4 right-0 -z-10 h-[320px] w-[480px] rounded-full bg-violet-bright/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1/4 left-0 -z-10 h-[280px] w-[420px] rounded-full bg-cyan/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            label="PROJECTS"
            title="Selected work"
            subtitle="Things I have designed, built and shipped, from AI tools to full stack platforms."
          />
        </Reveal>

        {/* Stats */}
        <Reveal className="mb-8 grid grid-cols-3 gap-3 sm:max-w-md" delay={0.05}>
          {stats.map((s) => (
            <div key={s.label} className="glass-card rounded-xl px-4 py-3">
              <p className="text-accent-gradient font-heading text-2xl font-bold">{s.value}</p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-outline">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Filter tabs */}
        {filters.length > 2 ? (
          <Reveal className="mb-10 flex flex-wrap gap-2" delay={0.08}>
            {filters.map((f) => {
              const isActive = active === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActive(f.key)}
                  aria-pressed={isActive}
                  className={`relative rounded-full border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet ${
                    isActive
                      ? "border-transparent text-canvas"
                      : "border-outline-variant/50 bg-white/5 text-muted hover:border-violet/40 hover:text-text"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright shadow-[0_0_20px_rgba(160,120,255,0.4)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </Reveal>
        ) : null}

        {/* Cards */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.div
                key={project.title}
                layout={!reduce}
                initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 30, scale: reduce ? 1 : 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.95 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={project.featured ? "md:col-span-2" : ""}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* More on GitHub */}
        {hasLink(site.github) ? (
          <Reveal className="mt-12 flex justify-center">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 font-heading text-[13px] font-medium text-text transition-colors hover:border-violet/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
            >
              More projects on GitHub
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}