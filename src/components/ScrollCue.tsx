"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export function ScrollCue() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Learn more about me"
      className="relative w-full px-5 py-14 sm:px-6 lg:px-8 xl:px-12"
    >
      <div className="mx-auto flex max-w-7xl justify-center">
        <Link
          href="/about"
          className="group flex flex-col items-center gap-4 rounded-2xl px-8 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet"
        >
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors group-hover:text-cyan-bright">
            Scroll to know me
          </span>

          <span className="flex h-14 w-8 items-start justify-center rounded-full border-2 border-outline-variant/60 p-1.5 transition-colors duration-300 group-hover:border-cyan/70 group-hover:shadow-[0_0_20px_rgba(76,215,246,0.3)]">
            <motion.span
              className="h-2.5 w-1.5 rounded-full bg-cyan-bright"
              animate={reduce ? undefined : { y: [0, 22, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />
          </span>

          <span className="inline-flex items-center gap-1.5 font-heading text-sm font-medium text-text">
            About Me
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}