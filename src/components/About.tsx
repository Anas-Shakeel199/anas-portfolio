"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bot, Code2, Download, MapPin, Zap } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import type { MouseEvent } from "react";
import { Reveal } from "@/components/Reveal";
import { loadState } from "@/lib/loadState";

// ---------- Apna content yahan se edit karo ----------
const BIO = [
  "I'm Anas Shakeel, a Full Stack Developer from Pakistan. I build web applications end to end: the interface with React and Next.js, the API with Node.js and Express.js, and the data layer with MongoDB.",
  "I enjoy adding AI features and automation to the products I build, and I like taking an idea from a rough sketch to something people can actually use.",
  "My projects include AceInterview-AI, an AI interview preparation platform; CravingLoops, a multi-vendor food delivery platform; and Drive Smart Pakistan, a driving simulation and learning platform for road safety education.",
  // Yahan apni education ya jo seekh rahe ho, uski ek line add kar sakte ho.
];

const FACTS = [
  { icon: MapPin, label: "Based in", value: "Pakistan" },
  { icon: Code2, label: "Stack", value: "MERN + Next.js" },
  { icon: Bot, label: "Focus", value: "AI Automation" },
  { icon: Zap, label: "Status", value: "Open to work" },
];

const TECH = [
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "AI Integration & Automation",
];

const CHIPS = [
  { label: "Next.js", pos: "top-8 -left-3 sm:-left-8", delay: 0 },
  { label: "Node.js", pos: "top-1/3 -right-3 sm:-right-8", delay: 0.8 },
  { label: "MongoDB", pos: "bottom-28 -left-3 sm:-left-8", delay: 1.6 },
  { label: "AI Automation", pos: "bottom-10 -right-3 sm:-right-8", delay: 2.4 },
];
// -----------------------------------------------------

function TiltPhoto() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 15 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-violet-bright/30 via-cyan/20 to-violet/30 blur-[70px]"
        aria-hidden="true"
      />

      <div style={{ perspective: 1000 }} onMouseMove={onMove} onMouseLeave={onLeave}>
        <motion.div style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}>
          {/* Ghoomta hua gradient border */}
          <div className="relative overflow-hidden rounded-3xl p-[3px]">
            <div
              className="absolute -inset-[60%] animate-spin [animation-duration:7s] motion-reduce:animate-none"
              style={{
                background:
                  "conic-gradient(from 0deg, #8b5cf6, #06b6d4, #a078ff, #4cd7f6, #8b5cf6)",
              }}
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[21px] bg-surface-3">
              <Image
                src="/AnasShakeel.png"
                alt="Anas Shakeel"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-canvas/80 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-canvas/60 px-4 py-3 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-semibold text-text">Anas Shakeel</p>
                  <p className="truncate font-mono text-[11px] text-cyan-bright">Full Stack Developer</p>
                </div>
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tairte hue tech chips */}
      {CHIPS.map((chip) => (
        <motion.span
          key={chip.label}
          className={`absolute ${chip.pos} rounded-full border border-white/10 bg-surface-high/90 px-3 py-1.5 font-mono text-[11px] font-semibold text-text shadow-lg backdrop-blur-md`}
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: chip.delay }}
        >
          {chip.label}
        </motion.span>
      ))}
    </div>
  );
}

function Marquee() {
  const reduce = useReducedMotion();
  const list = [...TECH, ...TECH];

  return (
    <div className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] overflow-hidden">
      <motion.div
        className="flex w-max"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {list.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="mr-4 shrink-0 rounded-full border border-outline-variant/40 bg-surface-high/60 px-5 py-2.5 font-mono text-sm text-muted"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function About() {
  const reduce = useReducedMotion();
  const delay = reduce ? 0 : loadState.done ? 0 : 2;

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: delay },
    },
  };

  const item: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="about"
      className="relative w-full overflow-x-clip px-5 py-16 sm:px-6 lg:px-8 lg:py-24 xl:px-12"
    >
      <div
        className="pointer-events-none absolute top-1/4 left-1/3 -z-10 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-violet-bright/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left: introduction */}
          <motion.div
            className="flex min-w-0 flex-col gap-6 lg:col-span-7"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.span
              variants={item}
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-bright"
            >
              {"// ABOUT ME"}
            </motion.span>

            <motion.h1
              variants={item}
              className="font-heading text-4xl leading-tight font-bold tracking-[-0.02em] text-text md:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m{" "}
              <span className="text-accent-gradient drop-shadow-[0_0_35px_rgba(160,120,255,0.4)]">
                Anas Shakeel
              </span>
            </motion.h1>

            <motion.p variants={item} className="font-heading text-xl font-semibold text-text md:text-2xl">
              Building products from <span className="text-cyan-bright">database</span> to{" "}
              <span className="text-violet-soft">UI</span>.
            </motion.p>

            <div className="flex flex-col gap-4">
              {BIO.map((paragraph) => (
                <motion.p
                  key={paragraph}
                  variants={item}
                  className="max-w-2xl text-base leading-8 text-muted md:text-lg"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div variants={item} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="glass-card rounded-xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40"
                >
                  <fact.icon size={18} className="mb-2 text-cyan-bright" aria-hidden="true" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-outline">
                    {fact.label}
                  </p>
                  <p className="mt-0.5 font-heading text-sm font-semibold text-text">{fact.value}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-bright via-violet-soft to-cyan-bright px-7 py-3.5 font-heading text-[13px] font-semibold text-canvas shadow-[0_0_30px_rgba(160,120,255,0.4)] transition-transform duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
              >
                View My Projects
                <ArrowRight size={16} aria-hidden="true" />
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
          </motion.div>

          {/* Right: photo */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: reduce ? 0 : 40, scale: reduce ? 1 : 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltPhoto />
          </motion.div>
        </div>

        {/* Tech marquee */}
        <Reveal className="mt-20 flex flex-col gap-5">
          <p className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-outline">
            Technologies I work with
          </p>
          <Marquee />
        </Reveal>
      </div>
    </section>
  );
}