"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Expand, Play, X } from "lucide-react";
import { videoCategories, videoProjects, type VideoProject } from "@/lib/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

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

export function VideoWork() {
  const [filter, setFilter] = useState<(typeof videoCategories)[number]>("All");
  const [open, setOpen] = useState<VideoProject | null>(null);
  const list = filter === "All" ? videoProjects : videoProjects.filter((p) => p.category === filter);

  return (
    <section id="work" className="scroll-mt-20 bg-white px-6 py-24 sm:px-10 md:py-32">
      <div id="video-work" className="mx-auto max-w-6xl scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Our Work · Video Production"
            title={<>Featured <em className="font-normal">films.</em></>}
            text="A selection from 100+ projects for brands, cafés, restaurants and businesses."
          />
        </div>

        <div className="mt-10 -mx-6 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0">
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
                  filter === c ? "border-ink bg-ink text-white" : "border-neutral-200 text-neutral-700 hover:border-neutral-400",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <button
              key={p.title}
              type="button"
              onClick={() => setOpen(p)}
              className="group text-left animate-in fade-in slide-in-from-bottom-2 duration-500"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
                <Image
                  src={p.thumbnail}
                  alt={`${p.title} — ${p.client}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-80 transition group-hover:opacity-100" />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">{p.category}</span>
                <span className="absolute top-4 right-4 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">{p.duration}</span>
                <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-full bg-brand text-white shadow-lg transition duration-300 group-hover:scale-110">
                  <Play className="size-5 translate-x-px fill-current" />
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3 className="font-semibold tracking-tight text-ink">{p.title}</h3>
                <span className="text-sm text-neutral-500">{p.year}</span>
              </div>
              <p className="text-sm text-neutral-500">{p.client}</p>
            </button>
          ))}
        </div>
      </div>
      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
