"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, Play, X } from "lucide-react";
import { nav, offerings, site } from "@/lib/content";
import { asset } from "@/lib/asset";

// Phone and tablet hero. The 3D orbit hero is a fixed 1440px stage, which becomes unreadable when scaled
// down, so below the lg breakpoint this stacked layout is shown instead.
export function MobileHero({ onWatch }: { onWatch: () => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="relative overflow-hidden bg-white lg:hidden">
      {/* top bar */}
      <header className="relative z-30 flex items-center justify-between px-5 pt-4 sm:px-8">
        <a href="#top" aria-label={site.name}>
          <Image src={asset("/kay-logo-mark.webp")} alt={site.name} width={72} height={46} priority className="h-11 w-auto rounded-lg" />
        </a>
        <div className="flex items-center gap-2">
          <a href="#contact" className="rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white">Enquire</a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-neutral-200 text-ink"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-3 top-[4.25rem] z-40 rounded-3xl border border-neutral-200 bg-white p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] animate-in fade-in slide-in-from-top-2 duration-200">
          <ul>
            {nav.map((n) => (
              <li key={n.label}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium text-ink hover:bg-neutral-50"
                >
                  {n.label}
                  <ArrowRight className="size-4 text-neutral-400" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-neutral-100 pt-3">
            {offerings.map((o) => (
              <a key={o.no} href={o.href} onClick={() => setOpen(false)} className="rounded-2xl bg-neutral-50 px-3 py-3 text-sm">
                <span className="font-display text-brand">{o.no}</span> <span className="font-medium text-ink">{o.title}</span>
              </a>
            ))}
          </div>
        </nav>
      )}

      {/* headline */}
      <div className="relative z-10 px-5 pt-10 text-center sm:px-8 sm:pt-14">
        <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-600">
          <span className="size-1.5 rounded-full bg-brand" /> Creative agency &amp; academy
        </p>
        <h1 className="font-display text-[clamp(2.6rem,11.5vw,5.5rem)] leading-[0.92] tracking-[-0.05em] text-ink">
          <span className="block font-medium">We create films,</span>
          <span className="block italic">websites &amp; editors.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-neutral-600 sm:text-lg">
          K Creative is a creative agency and learning platform for video production, website design and video-editing education.
        </p>
        <div className="mx-auto mt-7 flex max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
          <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)]">
            Start a project <ArrowRight className="size-4" />
          </a>
          <button type="button" onClick={onWatch} className="inline-flex items-center justify-center gap-2.5 rounded-full border border-neutral-200 bg-white px-6 py-3.5 font-semibold text-ink">
            <span className="grid size-6 place-items-center rounded-full bg-brand"><Play className="size-3 translate-x-px fill-white text-white" /></span>
            Watch showreel
          </button>
        </div>
      </div>

      {/* photo with floating cards */}
      <div className="relative mx-auto mt-8 h-[clamp(22rem,105vw,36rem)] max-w-xl">
        <svg aria-hidden viewBox="0 0 400 140" className="absolute inset-x-[-10%] top-[44%] z-0 w-[120%] text-neutral-300">
          <ellipse cx="200" cy="70" rx="195" ry="62" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <Image
          src={asset("/kay-hero.webp")}
          alt="K Creative founder"
          width={931}
          height={1689}
          priority
          sizes="(min-width: 640px) 420px, 80vw"
          className="absolute bottom-[-38%] left-1/2 z-10 w-[72%] max-w-[420px] -translate-x-1/2 animate-in fade-in slide-in-from-bottom-6 duration-1000"
        />
        <div className="kc-float absolute top-[4%] left-3 z-20 w-[44%] max-w-[190px] -rotate-6 rounded-2xl bg-white p-3.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_20px_40px_-20px_rgba(0,0,0,0.35)] sm:left-0 sm:p-4">
          <span className="mb-2 grid size-7 place-items-center rounded-full bg-brand"><Play className="size-3 translate-x-px fill-white text-white" /></span>
          <p className="text-sm leading-tight font-semibold text-ink">Video production that gets noticed.</p>
          <p className="mt-1 text-xs text-neutral-500">Films, ads &amp; social</p>
        </div>
        <div className="kc-float-b absolute top-[60%] right-3 z-20 w-[42%] max-w-[180px] rotate-6 rounded-2xl bg-white p-3.5 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_20px_40px_-20px_rgba(0,0,0,0.35)] sm:right-0 sm:p-4">
          <p className="text-sm leading-tight font-semibold text-ink">Learn video editing with us.</p>
          <p className="mt-1 text-xs text-neutral-500">Courses &amp; 30-day live training</p>
        </div>
        <div className="absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-white to-white/0" />
      </div>

      {/* offerings strip */}
      <div className="relative z-20 -mt-6 overflow-x-auto px-5 pb-10 [scrollbar-width:none] sm:px-8">
        <ul className="mx-auto flex w-max gap-2">
          {offerings.map((o) => (
            <li key={o.no}>
              <a href={o.href} className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium whitespace-nowrap text-ink shadow-sm">
                <span className="font-display text-brand">{o.no}</span>
                {o.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
