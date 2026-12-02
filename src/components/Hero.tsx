"use client";

import { loadState } from "@/lib/loadState";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, Copy, Download, MapPin, Terminal, Zap, CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

// Preloader jitni der chalta hai (secs). Agar preloader hata do to 0 kar do.
function getDelay() {
  return loadState.done ? 0 : 2;
}

const ROLE_PHRASES = [
  "FULL STACK DEVELOPER",
  "AI AUTOMATION BUILDER",
  "MERN + NEXT.JS ENGINEER",
];

const TERMINAL_COPY = `const developer: EngineerProfile = {
  name: "Anas Shakeel",
  role: "Full Stack Developer & AI Specialist",
  coreStack: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
  intelligence: ["OpenAI API", "LangChain", "Vector DBs", "n8n"],
  architecture: "Event-driven Microservices & Agent Workflows",
  mission: "Engineering software that bridges human intent with autonomous agentic pipelines.",
  openToWork: true,
  availability: "Immediate / Worldwide Remote"
};`;

function Typewriter({ phrases }: { phrases: string[] }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");

  useEffect(() => {
    if (reduce) {
      setText(phrases[0]);
      return;
    }
    let i = 0;
    let j = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const current = phrases[i];
      if (!deleting) {
        j++;
        setText(current.slice(0, j));
        if (j === current.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1600);
          return;
        }
        timer = window.setTimeout(tick, 70);
      } else {
        j--;
        setText(current.slice(0, j));
        if (j === 0) {
          deleting = false;
          i = (i + 1) % phrases.length;
          timer = window.setTimeout(tick, 350);
          return;
        }
        timer = window.setTimeout(tick, 35);
      }
    };

    timer = window.setTimeout(tick, getDelay() * 1000 + 400);
    return () => window.clearTimeout(timer);
  }, [reduce, phrases]);

  return (
    <span className="inline-flex min-h-4 items-center" aria-label={phrases[0]}>
      {"// "}
      {text}
      <span
        className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-cyan-bright motion-reduce:animate-none"
        aria-hidden="true"
      />
    </span>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduce) {
      setValue(to);
      return;
    }
    const duration = 1600;
    const start = performance.now() + getDelay() * 1000 + 500;
    let frame = 0;

    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to, reduce]);

  return (
    <>
      {value}
      {suffix}
    </>
  );
}

export function Hero() {
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
        delayChildren: reduce ? 0 : getDelay(),
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  async function copyTerminal() {
    try {
      await navigator.clipboard.writeText(TERMINAL_COPY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden border-b border-outline-variant/30 px-4 py-16 sm:px-6 lg:px-8 lg:py-40 xl:px-12"
    >
      {/* Background glows (slow pulse) */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/2 -z-10 h-[350px] w-[650px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full rounded-full bg-violet-bright/15 blur-[140px]"
          animate={reduce ? undefined : { opacity: [0.6, 1, 0.6], scale: [1, 1.12, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div
        className="pointer-events-none absolute top-2/3 right-10 -z-10 h-[300px] w-[450px]"
        aria-hidden="true"
      >
        <motion.div
          className="h-full w-full rounded-full bg-cyan/15 blur-[130px]"
          animate={reduce ? undefined : { opacity: [1, 0.55, 1], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="mx-auto flex max-w-[1480px] flex-col gap-12">
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : getDelay(), ease: "easeOut" }}
        >
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-outline-variant/50 bg-surface-high/90 px-4 py-1.5 shadow-sm backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
            </span>
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-mint">
              Available for new opportunities
            </span>
            <span className="text-xs text-outline">/</span>
            <span className="font-mono text-xs font-medium text-muted">
              Full Stack &amp; AI Automation
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column (staggered entrance) */}
          <motion.div
            className="flex min-w-0 flex-col gap-6 lg:col-span-7"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={item} className="flex flex-col gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-bright">
                <Typewriter phrases={ROLE_PHRASES} />
              </span>
              <h1 className="font-heading text-[40px] leading-12 font-bold tracking-[-0.02em] text-text md:text-6xl md:leading-[1.1] lg:text-7xl lg:leading-none lg:tracking-[-0.03em]">
                Hi, I&apos;m{" "}
                <span className="text-accent-gradient drop-shadow-[0_0_35px_rgba(160,120,255,0.4)]">
                  Anas Shakeel
                </span>
              </h1>
              <p className="max-w-2xl font-heading text-xl leading-8 font-semibold tracking-tight text-text md:text-2xl">
                Full Stack Developer specializing in{" "}
                <span className="font-bold text-cyan-bright">
                  intelligent, autonomous AI systems
                </span>{" "}
                &amp; modern web platforms.
              </p>
            </motion.div>

            <motion.p
              variants={item}
              className="max-w-xl text-base leading-7 text-muted md:text-lg md:leading-8"
            >
              I engineer high-performance web applications powered by robust microservices,
              autonomous agentic pipelines, and fluid human-grade user experiences.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-7 py-3.5 font-heading text-[13px] font-semibold text-canvas shadow-[0_0_30px_rgba(160,120,255,0.4)] transition-transform duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
              >
                View My Work
                <ArrowDown size={16} className="animate-bounce motion-reduce:animate-none" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant/60 bg-surface-high/80 px-6 py-3.5 font-heading text-[13px] font-medium text-text transition-colors hover:border-violet/50 hover:bg-surface-highest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
              >
                <Terminal size={16} className="text-cyan-bright" aria-hidden="true" />
                Initiate Contact
              </Link>
              <a
                href="/resume.pdf"
                download="Anas-Shakeel-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 font-heading text-[13px] font-medium text-text transition-colors hover:border-white/20 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
              >
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </motion.div>

            {/* Stats (count-up) */}
            <motion.div
              variants={item}
              className="mt-6 grid grid-cols-3 gap-6 border-t border-outline-variant/30 pt-8"
            >
              <div>
                <p className="font-heading text-2xl font-extrabold text-[#D0BCFF] md:text-4xl">
                  <CountUp to={3} suffix="+" />
                </p>
                <p className="mt-1 font-mono text-xs text-muted">Flagship Apps</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-[#4CD7F6] md:text-4xl">
                  <CountUp to={100} suffix="%" />
                </p>
                <p className="mt-1 font-mono text-xs text-muted">TypeScript &amp; AI</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-extrabold text-[#4EDEA3] md:text-4xl">
                  24/7
                </p>
                <p className="mt-1 font-mono text-xs text-muted">Autonomous Flows</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column */}
          <motion.div
            className="relative flex min-w-0 flex-col gap-4 lg:col-span-5"
            initial={{ opacity: 0, x: reduce ? 0 : 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : getDelay() + 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="pointer-events-none absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-r from-violet-bright/30 via-cyan/20 to-violet/30 opacity-80 blur-[60px] motion-reduce:opacity-50"
              aria-hidden="true"
            />

            {/* Profile card (floating) */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <article className="rounded-xl border border-outline-variant/40 bg-surface/90 p-4 shadow-xl backdrop-blur-xl transition-colors hover:border-violet/50">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0">
                    <div
                      className="absolute -inset-[3px] animate-pulse rounded-[14px] bg-gradient-to-br from-violet-bright via-cyan to-violet opacity-80 [animation-duration:3s] motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-3 ring-2 ring-canvas">
                      <Image
                        src="/AnasShakeel.png"
                        alt="Anas Shakeel"
                        fill
                        sizes="80px"
                        className="object-cover object-[center_25%] scale-110"
                      />
                    </div>
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate font-heading text-xl font-semibold text-text">
                        Anas Shakeel
                      </p>
                      <CheckCircle2 size={16} className="shrink-0 text-cyan-bright" aria-hidden="true" />
                    </div>
                    <p className="truncate font-mono text-xs font-medium text-cyan-bright">
                      Full Stack Developer &amp; AI Engineer
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded border border-outline-variant/30 bg-surface-highest px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                        <MapPin size={12} className="text-mint" aria-hidden="true" />
                        Pakistan / Remote
                      </span>
                      <span className="inline-flex items-center gap-1 rounded border border-outline-variant/30 bg-surface-highest px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-mint">
                        <Zap size={12} aria-hidden="true" />
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </motion.div>

            {/* Terminal */}
            <div className="overflow-hidden rounded-xl border border-violet/30 bg-canvas/95 shadow-[0_0_30px_rgba(160,120,255,0.25),0_0_60px_rgba(76,215,246,0.15)] transition-shadow hover:border-cyan/50 hover:shadow-[0_0_40px_rgba(160,120,255,0.35),0_0_80px_rgba(76,215,246,0.25)]">
              <div className="flex items-center justify-between border-b border-outline-variant/40 bg-surface-high/90 px-4 py-3 backdrop-blur-md">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-error/90" aria-hidden="true" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/90" aria-hidden="true" />
                  <span className="h-3 w-3 rounded-full bg-mint-bright/90" aria-hidden="true" />
                  <span className="ml-2 inline-flex items-center gap-1.5 truncate font-mono text-xs font-medium text-text">
                    <Terminal size={14} className="text-cyan-bright" aria-hidden="true" />
                    anas-shakeel.config.ts
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyTerminal}
                  className="inline-flex items-center gap-1 rounded border border-outline-variant/30 bg-surface-highest px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted transition-colors hover:border-violet/40 hover:text-violet-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                >
                  {copied ? "Copied" : "Copy"}
                  <Copy size={12} aria-hidden="true" />
                </button>
              </div>

              <pre className="overflow-x-auto bg-canvas/90 p-5 font-mono text-xs leading-relaxed">
                <code>
                  <span className="font-semibold text-violet-bright">const</span>{" "}
                  <span className="font-semibold text-cyan-bright">developer</span>
                  : <span className="text-mint-bright">EngineerProfile</span>
                  {" = {"}
                  {"\n  "}
                  <span className="text-muted">name</span>:{" "}
                  <span className="text-mint-bright">&quot;Anas Shakeel&quot;</span>,
                  {"\n  "}
                  <span className="text-muted">role</span>:{" "}
                  <span className="text-mint-bright">
                    &quot;Full Stack Developer &amp; AI Specialist&quot;
                  </span>
                  ,
                  {"\n  "}
                  <span className="text-muted">coreStack</span>: [
                  <span className="text-violet-soft">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-violet-soft">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-violet-soft">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-violet-soft">&quot;MongoDB&quot;</span>],
                  {"\n  "}
                  <span className="text-muted">intelligence</span>: [
                  <span className="text-cyan-bright">&quot;OpenAI API&quot;</span>,{" "}
                  <span className="text-cyan-bright">&quot;LangChain&quot;</span>,{" "}
                  <span className="text-cyan-bright">&quot;Vector DBs&quot;</span>,{" "}
                  <span className="text-cyan-bright">&quot;n8n&quot;</span>],
                  {"\n  "}
                  <span className="text-muted">architecture</span>:{" "}
                  <span className="text-violet-soft">
                    &quot;Event-driven Microservices &amp; Agent Workflows&quot;
                  </span>
                  ,
                  {"\n  "}
                  <span className="text-muted">mission</span>:{" "}
                  <span className="text-violet-soft">
                    &quot;Engineering software that bridges human intent with autonomous agentic pipelines.&quot;
                  </span>
                  ,
                  {"\n  "}
                  <span className="text-muted">openToWork</span>:{" "}
                  <span className="font-bold text-mint">true</span>,
                  {"\n  "}
                  <span className="text-muted">availability</span>:{" "}
                  <span className="text-mint-bright">&quot;Immediate / Worldwide Remote&quot;</span>
                  {"\n"}
                  {"};"}
                  <span
                    className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-cyan-bright motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                </code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}