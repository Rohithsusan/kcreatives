import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { webProjects } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { Parallax, Reveal } from "@/components/immersive/scroll-fx";

export function WebWork() {
  return (
    <section id="web-work" className="scroll-mt-20 bg-neutral-50 px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our Work · Website Design"
            title={<>Websites that <em className="font-normal">work hard.</em></>}
            text="Designed and built for cafés, food brands, photography studios and businesses."
          />
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-black">
            Enquire about a website <ArrowUpRight className="size-4" />
          </a>
        </div>

        <div className="mt-14 space-y-6">
          {webProjects.map((p, i) => (
            <Reveal key={p.title}>
            <article
              className="grid items-center gap-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10 lg:grid-cols-[1.35fr_1fr]"
            >
              {/* desktop + mobile preview */}
              <div className={`relative pb-6 pr-10 sm:pr-16 ${i % 2 ? "lg:order-2" : ""}`}>
                <Parallax distance={24}>
                <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_24px_50px_-28px_rgba(0,0,0,0.35)]">
                  <div className="flex items-center gap-1.5 border-b border-neutral-200 bg-neutral-50 px-3 py-2">
                    <span className="size-2.5 rounded-full bg-brand" />
                    <span className="size-2.5 rounded-full bg-neutral-300" />
                    <span className="size-2.5 rounded-full bg-neutral-300" />
                    <span className="ml-3 h-4 flex-1 rounded bg-neutral-200/70" />
                  </div>
                  <div className="relative aspect-[16/10]">
                    <Image src={p.desktop} alt={`${p.title} desktop preview`} fill sizes="(min-width: 1024px) 50vw, 90vw" className="object-cover" />
                  </div>
                </div>
                </Parallax>
                <Parallax distance={-60} className="absolute right-0 bottom-0 w-[28%] max-w-[150px]">
                <div className="overflow-hidden rounded-[1.4rem] border-[5px] border-ink bg-ink shadow-xl">
                  <div className="relative aspect-[9/19] overflow-hidden rounded-[1rem]">
                    <Image src={p.mobile} alt={`${p.title} mobile preview`} fill sizes="150px" className="object-cover" />
                  </div>
                </div>
                </Parallax>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">{p.industry}</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-ink">{p.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{p.client}</p>
                <p className="mt-4 text-neutral-600">{p.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-ink transition hover:border-ink">
                      Visit website <ArrowUpRight className="size-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-dashed border-neutral-300 px-4 py-2 text-sm text-neutral-400">Live link coming soon</span>
                  )}
                  <a href="#contact" className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand/5">
                    Want one like this?
                  </a>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
