import Image from "next/image";
import { about } from "@/lib/content";
import { SectionHeading } from "./section-heading";
import { asset } from "@/lib/asset";
import { Parallax, Reveal } from "@/components/immersive/scroll-fx";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-neutral-100">
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand/90 to-brand/0" />
          <Parallax distance={40} className="absolute inset-0 top-[8%]">
            <Image src={asset("/kay-hero.webp")} alt="K Creative founder" fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain object-bottom" />
          </Parallax>
          <Image src={asset("/kay-logo-mark.webp")} alt="" width={96} height={62} className="absolute top-5 left-5 rounded-xl shadow-lg" />
        </div>
        <Reveal>
        <div>
          <SectionHeading eyebrow="About K Creative" title={about.title} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-neutral-600">
            {about.body.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {about.values.map((v, i) => (
              <div key={v.title} className="rounded-2xl border border-neutral-200 p-5">
                <span className="font-display text-lg text-brand">0{i + 1}</span>
                <h3 className="mt-1 font-semibold text-ink">{v.title}</h3>
                <p className="mt-1 text-sm text-neutral-500">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
