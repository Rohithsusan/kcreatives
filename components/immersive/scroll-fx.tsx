"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/** Thin brand-red bar at the top of the viewport showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brand" />;
}

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ children, delay = 0, className, y = 40 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Moves its children vertically at a different speed from the page while it passes through the viewport. */
export function Parallax({ children, distance = 80, className }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Two rows of oversized words sliding in opposite directions as the band scrolls past. */
export function Marquee({ words, className, dark = false }: { words: string[]; className?: string; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], reduce ? ["-10%", "-10%"] : ["0%", "-35%"]);
  const b = useTransform(scrollYProgress, [0, 1], reduce ? ["-25%", "-25%"] : ["-40%", "-5%"]);
  const row = [...words, ...words, ...words];
  return (
    <div ref={ref} aria-hidden className={cn("overflow-hidden py-10 select-none md:py-16", dark ? "bg-ink text-white" : "bg-white text-ink", className)}>
      {[a, b].map((x, r) => (
        <motion.div key={r} style={{ x }} className="flex w-max items-center gap-8 whitespace-nowrap md:gap-12">
          {row.map((w, i) => (
            <span key={i} className="flex items-center gap-8 md:gap-12">
              <span
                className={cn(
                  "font-display text-[17vw] leading-[1.05] tracking-[-0.05em] md:text-[9vw]",
                  r === 1 && "italic",
                  (i + r) % 2 === 1 && "text-transparent [-webkit-text-stroke:1.5px_currentColor]",
                )}
              >
                {w}
              </span>
              <span className="size-3 rounded-full bg-brand md:size-5" />
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}

/** Grows its child from an inset rounded card to full width as it scrolls into view. */
export function ExpandIn({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.88, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [48, 0]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, borderRadius: radius }} className="origin-top overflow-hidden">
        {children}
      </motion.div>
    </div>
  );
}
