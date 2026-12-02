"use client";

import { loadState } from "@/lib/loadState";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Preloader() {
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const duration = reduceMotion ? 400 : 1800;
        const start = performance.now();
        let frame = 0;
        let hideTimer: number | undefined;

        document.body.style.overflow = "hidden";

        function tick(now: number) {
            const p = Math.min(100, Math.round(((now - start) / duration) * 100));
            setProgress(p);
            if (p < 100) {
                frame = requestAnimationFrame(tick);
            } else {
                hideTimer = window.setTimeout(() => {
                    loadState.done = true;
                    document.body.style.overflow = "";
                    setVisible(false);
                }, 250);
            }
        }

        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
            if (hideTimer) window.clearTimeout(hideTimer);
            document.body.style.overflow = "";
        };
    }, []);

    return (
        <AnimatePresence>
            {visible ? (
                <motion.div
                    key="preloader"
                    role="status"
                    aria-label="Loading portfolio"
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-canvas data-lenis-prevent"
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                >
                    <div
                        className="pointer-events-none absolute top-1/3 left-1/2 h-[320px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-bright/15 blur-[120px]"
                        aria-hidden="true"
                    />
                    <div
                        className="pointer-events-none absolute right-10 bottom-1/4 h-[260px] w-[380px] rounded-full bg-cyan/15 blur-[110px]"
                        aria-hidden="true"
                    />

                    <div className="relative flex flex-col items-center gap-6">
                    <div className="relative h-28 w-28 overflow-hidden rounded-full ring-2 ring-violet/60 shadow-glow-violet">
  <Image
    src="/AnasShakeel.png"
    alt="Anas Shakeel"
    fill
    priority
    sizes="224px"
    className="object-cover object-[50%_10%]"
  />
</div>

                        <div className="flex flex-col items-center gap-1">
                            <p className="font-heading text-xl font-semibold text-text">Anas Shakeel</p>
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-bright">
                                Full Stack Developer
                            </p>
                        </div>

                        <div className="flex w-64 flex-col gap-2">
                            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                                <div
                                    className="bg-accent-gradient h-full rounded-full"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                                <span>Loading...</span>
                                <span>{progress}%</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}