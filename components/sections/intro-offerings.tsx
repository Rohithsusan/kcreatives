"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { intro, offerings, type Offering } from "@/lib/content";
import { Reveal } from "@/components/immersive/scroll-fx";
import { SectionHeading } from "./section-heading";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {children}&nbsp;
    </motion.span>
  );
}

/** The agency statement lights up word by word while the section is pinned. */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = intro.statement.split(" ");
  const statsY = useTransform(scrollYProgress, [0.7, 0.95], reduce ? [0, 0] : [60, 0]);
  const statsOpacity = useTransform(scrollYProgress, [0.7, 0.95], reduce ? [1, 1] : [0, 1]);

  return (
    <section id="intro" ref={ref} className="relative h-[260vh] scroll-mt-0 border-t border-neutral-200 bg-white">
      <div className="sticky top-0 flex h-screen items-center px-6 sm:px-10">
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            <span className="h-px w-6 bg-brand" />
            {intro.eyebrow}
          </p>
          <p className="font-display text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[1.12] font-medium tracking-[-0.03em] text-ink">
            {reduce
              ? intro.statement
              : words.map((w, i) => (
                  <Word key={i} progress={scrollYProgress} range={[(i / words.length) * 0.65, ((i + 1) / words.length) * 0.65]}>
                    {w}
                  </Word>
                ))}
          </p>
          <motion.dl
            style={{ y: statsY, opacity: statsOpacity }}
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:mt-16 md:grid-cols-4"
          >
            {intro.stats.map((s) => (
              <div key={s.label} className="bg-white p-5 sm:p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-medium tracking-tight text-ink sm:text-5xl">{s.value}</dd>
                <dd className="mt-2 text-sm text-neutral-500">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

function OfferingCard({ o, i, total, progress }: { o: Offering; i: number; total: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  // Each card shrinks and dims slightly as the cards after it slide over it.
  const scale = useTransform(progress, [i / total, 1], reduce ? [1, 1] : [1, 1 - (total - i) * 0.045]);
  const dim = useTransform(progress, [i / total, (i + 1) / total], reduce ? [0, 0] : [0, i === total - 1 ? 0 : 0.35]);
  const imgScale = useTransform(progress, [Math.max(0, (i - 1) / total), (i + 1) / total], reduce ? [1, 1] : [1.25, 1]);

  return (
    <div className="sticky top-0 flex h-screen items-center px-4 sm:px-10">
      <motion.a
        href={o.href}
        style={{ scale, top: `${i * 22}px` }}
        className="group relative mx-auto grid w-full max-w-6xl origin-top overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] md:h-[72vh] md:grid-cols-[1.1fr_1fr]"
      >
        <div className="relative h-[34vh] overflow-hidden md:h-full">
          <motion.div style={{ scale: imgScale }} className="absolute inset-0">
            <Image src={o.image} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover grayscale transition duration-700 group-hover:grayscale-0" />
          </motion.div>
          <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-wide text-ink backdrop-blur">{o.group}</span>
          <span className="absolute bottom-4 left-5 font-display text-[22vw] leading-none text-white/90 mix-blend-difference md:text-[9rem]">{o.no}</span>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Offering {o.no} / 0{total}</p>
          <h3 className="mt-3 font-display text-4xl leading-none font-medium tracking-[-0.035em] text-ink md:text-6xl">{o.title}</h3>
          <p className="mt-4 text-neutral-600 md:text-lg">{o.summary}</p>
          <ul className="mt-6 grid gap-2.5 text-sm text-neutral-700 sm:grid-cols-2 md:text-base">
            {o.points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="size-4 shrink-0 text-brand" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition group-hover:bg-brand">
            {o.cta}
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
      </motion.a>
    </div>
  );
}

/** The four offerings pin one after another and stack like a deck as you scroll. */
export function Offerings() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="offerings" className="scroll-mt-0 bg-neutral-50 pt-24 md:pt-32">
      <div className="px-6 sm:px-10">
        <Reveal className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What we do"
            title={<>Four offerings. <em className="font-normal">One studio.</em></>}
            text="Two ways we create for brands, and two ways we teach editors. Keep scrolling."
          />
        </Reveal>
      </div>
      <div ref={ref} className="relative mt-4">
        {offerings.map((o, i) => (
          <OfferingCard key={o.no} o={o} i={i} total={offerings.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
