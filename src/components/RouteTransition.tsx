"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const DURATION = 700; // milliseconds, kam ya zyada kar sakte ho

export function RouteTransition() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setShow(true);
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, DURATION);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="route-transition"
          role="status"
          aria-label="Loading page"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-canvas data-lenis-prevent"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div
            className="h-14 w-14 animate-spin rounded-full border-[3px] border-white/10 border-t-cyan-bright border-r-violet-bright"
            aria-hidden="true"
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}