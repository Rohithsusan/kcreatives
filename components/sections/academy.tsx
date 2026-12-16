import Image from "next/image";
import { ArrowRight, CalendarDays, Check, Clock, PlayCircle, Users } from "lucide-react";
import { academy } from "@/lib/content";
import { Reveal } from "@/components/immersive/scroll-fx";

export function Academy() {
  const { recorded, courses, live } = academy;
  return (
    <section id="academy" className="scroll-mt-20 bg-ink px-6 py-24 text-white sm:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
          <span className="h-px w-6 bg-brand" />
          K Creative Academy
        </p>
        <h2 className="max-w-3xl font-display text-4xl leading-[1.02] font-medium tracking-[-0.035em] sm:text-5xl md:text-6xl">
          Learn to edit like <em className="font-normal">the studio does.</em>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">{academy.intro}</p>

        {/* Recorded courses */}
        <div id="courses" className="mt-16 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-xl text-brand">03</p>
              <h3 className="text-3xl font-semibold tracking-[-0.02em]">{recorded.title}</h3>
              <p className="mt-2 max-w-xl text-white/65">{recorded.summary}</p>
            </div>
          </div>
          <ul className="mt-6 grid gap-x-8 gap-y-2 text-sm text-white/80 sm:grid-cols-2 lg:grid-cols-3">
            {recorded.features.map((f) => (
              <li key={f} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-brand" />{f}</li>
            ))}
          </ul>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {courses.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.12} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:border-white/25">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={c.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                  <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink">{c.level}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h4 className="text-lg font-semibold tracking-tight">{c.title}</h4>
                  <p className="mt-2 flex gap-4 text-sm text-white/55">
                    <span className="inline-flex items-center gap-1"><PlayCircle className="size-4" />{c.lessons} lessons</span>
                    <span className="inline-flex items-center gap-1"><Clock className="size-4" />{c.hours}</span>
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-white/70">
                    {c.curriculum.map((m, i) => (
                      <li key={m} className="flex gap-2"><span className="text-white/35 tabular-nums">{String(i + 1).padStart(2, "0")}</span>{m}</li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="text-lg font-semibold">{c.price}</span>
                    <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-neutral-200">
                      Enrol <ArrowRight className="size-4" />
                    </a>
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Live training */}
        <Reveal>
        <div id="live" className="mt-20 grid scroll-mt-24 gap-10 overflow-hidden rounded-3xl bg-brand p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-display text-xl text-white/70">04</p>
            <h3 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">{live.title}</h3>
            <p className="mt-2 text-white/80">{live.format}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1.5"><Clock className="size-4" />{live.duration}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1.5"><CalendarDays className="size-4" />{live.nextBatch}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1.5"><Users className="size-4" />{live.seats}</span>
            </div>
            <ul className="mt-8 space-y-2.5">
              {live.features.map((f) => (
                <li key={f} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0" />{f}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-black">
                Register for next batch <ArrowRight className="size-4" />
              </a>
              <span className="text-sm text-white/80">{live.price}</span>
            </div>
          </div>
          <ol className="space-y-3 self-center">
            {live.schedule.map((s) => (
              <li key={s.week} className="flex items-center gap-5 rounded-2xl bg-white p-5 text-ink">
                <span className="w-16 shrink-0 text-xs font-semibold uppercase tracking-[0.15em] text-brand">{s.week}</span>
                <span className="font-medium">{s.topic}</span>
              </li>
            ))}
          </ol>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
