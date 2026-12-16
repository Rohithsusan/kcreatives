"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Reveal } from "@/components/immersive/scroll-fx";
import { ArrowUpRight, Expand, Play, X } from "lucide-react";
import { videoCategories, videoProjects, type VideoProject } from "@/lib/content";
import { cn } from "@/lib/utils";

const isFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

function Lightbox({ project, onClose }: { project: VideoProject; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div ref={box} className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
          {project.videoUrl ? (
            isFile(project.videoUrl) ? (
              <video src={project.videoUrl} poster={project.thumbnail} controls autoPlay playsInline className="size-full" />
            ) : (
              <iframe src={project.videoUrl} title={project.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="size-full" />
            )
          ) : (
            <>
              <Image src={project.thumbnail} alt="" fill sizes="100vw" className="object-cover opacity-50" />
              <div className="absolute inset-0 grid place-items-center text-center text-white">
                <div>
                  <Play className="mx-auto mb-3 size-10 opacity-80" />
                  <p className="text-lg font-medium">Video coming soon</p>
                  <p className="mt-1 text-sm text-white/60">Add a videoUrl for this project in lib/content.ts</p>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-start justify-between gap-4 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{project.category}</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">{project.title}</h3>
            <p className="mt-1 max-w-xl text-sm text-white/70">{project.description}</p>
          </div>
          <dl className="grid grid-cols-3 gap-6 text-sm">
            <div><dt className="text-white/50">Client</dt><dd>{project.client}</dd></div>
            <div><dt className="text-white/50">Year</dt><dd>{project.year}</dd></div>
            <div><dt className="text-white/50">Length</dt><dd>{project.duration}</dd></div>
          </dl>
        </div>
        <div className="absolute -top-12 right-0 flex gap-2">
          <button
            type="button"
            onClick={() => box.current?.requestFullscreen?.()}
            className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Full screen"
          >
            <Expand className="size-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Filters({ filter, setFilter, dark = false }: { filter: Filter; setFilter: (f: Filter) => void; dark?: boolean }) {
  return (
    <div role="tablist" aria-label="Filter by category" className="flex w-max gap-2">
      {videoCategories.map((c) => (
        <button
          key={c}
          type="button"
          role="tab"
          aria-selected={filter === c}
          onClick={() => setFilter(c)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition",
            dark
              ? filter === c ? "border-white bg-white text-ink" : "border-white/20 text-white/75 hover:border-white/50"
              : filter === c ? "border-ink bg-ink text-white" : "border-neutral-200 text-neutral-700 hover:border-neutral-400",
          )}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

type Filter = (typeof videoCategories)[number];

/** Desktop: the section pins and the reel of films slides sideways as you scroll down. */
function PinnedReel({ list, filter, setFilter, onOpen }: { list: VideoProject[]; filter: Filter; setFilter: (f: Filter) => void; onOpen: (p: VideoProject) => void }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dist = useMotionValue(0);
  const [height, setHeight] = useState("100vh");
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * dist.get());
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useLayoutEffect(() => {
    const measure = () => {
      const d = Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth);
      dist.set(d);
      setHeight(`calc(100vh + ${d}px)`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [list, dist]);

  return (
    <div ref={section} style={{ height }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-10">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              <span className="h-px w-6 bg-brand" />Our Work · Video Production
            </p>
            <h2 className="font-display text-6xl leading-none font-medium tracking-[-0.04em] whitespace-nowrap text-white xl:text-7xl">
              Featured <em className="font-normal">films.</em>
            </h2>
          </div>
          <Filters filter={filter} setFilter={setFilter} dark />
        </div>

        <motion.div ref={track} style={{ x }} className="mt-8 flex w-max gap-6 pr-[10vw] pl-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))]">
          {list.map((p, i) => (
            <button
              key={p.title}
              type="button"
              onClick={() => onOpen(p)}
              className="group relative h-[50vh] max-h-[520px] shrink-0 overflow-hidden rounded-3xl bg-neutral-900 text-left aspect-[4/5] first:aspect-[16/11]"
            >
              <Image src={p.thumbnail} alt={`${p.title} — ${p.client}`} fill sizes="45vw" className="object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/20" />
              <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">{p.category}</span>
              <span className="absolute top-5 right-5 font-display text-2xl text-white/60">{String(i + 1).padStart(2, "0")}</span>
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="text-sm text-white/65">{p.client} · {p.year} · {p.duration}</p>
                </div>
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand transition duration-300 group-hover:scale-110">
                  <Play className="size-5 translate-x-px fill-current" />
                </span>
              </div>
            </button>
          ))}
          <a href="#contact" className="flex h-[50vh] max-h-[520px] aspect-[3/4] shrink-0 flex-col justify-between rounded-3xl border border-white/15 p-8 text-white transition hover:border-white/40">
            <span className="font-display text-5xl leading-none tracking-[-0.04em]">100+ projects<br /><em>and counting.</em></span>
            <span className="inline-flex items-center gap-2 font-semibold">Start yours <ArrowUpRight className="size-5" /></span>
          </a>
        </motion.div>

        <div className="mx-auto mt-10 h-px w-full max-w-6xl bg-white/15 px-10">
          <motion.div style={{ width: bar }} className="h-px bg-brand" />
        </div>
      </div>
    </div>
  );
}

export function VideoWork() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<VideoProject | null>(null);
  const reduce = useReducedMotion();
  const list = filter === "All" ? videoProjects : videoProjects.filter((p) => p.category === filter);

  return (
    <section id="work" className="scroll-mt-0 bg-ink">
      <div id="video-work" className={cn("hidden", !reduce && "lg:block")}>
        <PinnedReel list={list} filter={filter} setFilter={setFilter} onOpen={setOpen} />
      </div>

      {/* phones, tablets and reduced motion: a regular grid */}
      <div className={cn("px-6 py-24 sm:px-10 md:py-32", !reduce && "lg:hidden")}>
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            <span className="h-px w-6 bg-brand" />Our Work · Video Production
          </p>
          <h2 className="font-display text-4xl leading-[1.02] font-medium tracking-[-0.035em] text-white sm:text-5xl md:text-6xl">
            Featured <em className="font-normal">films.</em>
          </h2>
          <p className="mt-5 max-w-2xl text-base text-white/60 sm:text-lg">A selection from 100+ projects for brands, cafés, restaurants and businesses.</p>
          <div className="mt-10 -mx-6 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
            <Filters filter={filter} setFilter={setFilter} dark />
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <Reveal key={p.title}>
                <button type="button" onClick={() => setOpen(p)} className="group w-full text-left">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-900">
                    <Image src={p.thumbnail} alt={`${p.title} — ${p.client}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                    <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">{p.category}</span>
                    <span className="absolute top-4 right-4 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white">{p.duration}</span>
                    <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full bg-brand text-white shadow-lg">
                      <Play className="size-5 translate-x-px fill-current" />
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h3 className="font-semibold tracking-tight text-white">{p.title}</h3>
                    <span className="text-sm text-white/50">{p.year}</span>
                  </div>
                  <p className="text-sm text-white/50">{p.client}</p>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
