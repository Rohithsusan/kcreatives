import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { intro, offerings } from "@/lib/content";
import { SectionHeading } from "./section-heading";

export function Intro() {
  return (
    <section id="intro" className="scroll-mt-20 border-t border-neutral-200 bg-white px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
          <span className="h-px w-6 bg-brand" />
          {intro.eyebrow}
        </p>
        <p className="font-display text-3xl leading-[1.15] font-medium tracking-[-0.03em] text-ink sm:text-4xl md:text-5xl">
          {intro.statement}
        </p>
        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 md:grid-cols-4">
          {intro.stats.map((s) => (
            <div key={s.label} className="bg-white p-6 sm:p-8">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">{s.value}</dd>
              <dd className="mt-2 text-sm text-neutral-500">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Offerings() {
  return (
    <section id="offerings" className="scroll-mt-20 bg-neutral-50 px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What we do"
          title={<>Four offerings. <em className="font-normal">One studio.</em></>}
          text="Two ways we create for brands, and two ways we teach editors."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {offerings.map((o) => (
            <a
              key={o.no}
              href={o.href}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.25)]"
            >
              <div className="relative aspect-[16/8] overflow-hidden">
                <Image
                  src={o.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold tracking-wide text-ink backdrop-blur">
                  {o.group}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-2xl text-brand">{o.no}</span>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{o.title}</h3>
                </div>
                <p className="mt-3 text-neutral-600">{o.summary}</p>
                <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-neutral-700 sm:grid-cols-2">
                  {o.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-brand" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  {o.cta}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
