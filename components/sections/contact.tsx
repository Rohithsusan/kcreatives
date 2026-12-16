"use client";

import { useState } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { enquiryTopics, nav, offerings, site } from "@/lib/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { Reveal } from "@/components/immersive/scroll-fx";

const field =
  "w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-ink placeholder:text-neutral-400 outline-none transition focus:border-ink focus:ring-4 focus:ring-black/5";

export function Contact() {
  const [topic, setTopic] = useState(enquiryTopics[0]);
  const [sent, setSent] = useState(false);

  // No backend yet: the enquiry opens the visitor's mail app, addressed to the studio.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [`Name: ${f.get("name")}`, `Email: ${f.get("email")}`, `Phone: ${f.get("phone") || "-"}`, `Interested in: ${topic}`, "", String(f.get("message") || "")].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${topic}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-neutral-50 px-6 py-24 sm:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title={<>Let&apos;s make <em className="font-normal">something.</em></>}
            text="Tell us about your project or the course you're interested in — we'll get back to you within two working days."
          />
          <ul className="mt-10 space-y-4 text-neutral-700">
            <li className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-white shadow-sm"><Mail className="size-4 text-brand" /></span><a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a></li>
            <li className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-white shadow-sm"><Phone className="size-4 text-brand" /></span><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-ink">{site.phone}</a></li>
            <li className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-white shadow-sm"><MapPin className="size-4 text-brand" /></span>{site.location}</li>
          </ul>
        </div>

        <Reveal delay={0.1}>
        <form onSubmit={onSubmit} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(0,0,0,0.35)] sm:p-10">
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-ink">I&apos;m interested in</legend>
            <div className="flex flex-wrap gap-2">
              {enquiryTopics.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition",
                    topic === t ? "border-brand bg-brand text-white" : "border-neutral-200 text-neutral-700 hover:border-neutral-400",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-ink">Name<input name="name" required autoComplete="name" className={cn(field, "mt-1.5")} placeholder="Your name" /></label>
            <label className="block text-sm font-medium text-ink">Email<input name="email" type="email" required autoComplete="email" className={cn(field, "mt-1.5")} placeholder="you@example.com" /></label>
            <label className="block text-sm font-medium text-ink sm:col-span-2">Phone <span className="font-normal text-neutral-400">(optional)</span><input name="phone" type="tel" autoComplete="tel" className={cn(field, "mt-1.5")} placeholder="+91" /></label>
            <label className="block text-sm font-medium text-ink sm:col-span-2">Message<textarea name="message" required rows={5} className={cn(field, "mt-1.5 resize-y")} placeholder="Tell us about the project, timeline or course…" /></label>
          </div>
          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition hover:bg-black sm:w-auto">
            Send enquiry <ArrowRight className="size-4" />
          </button>
          {sent && <p className="mt-4 text-sm text-neutral-600" role="status">Your mail app should open with the enquiry ready to send.</p>}
        </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink px-6 pt-20 pb-10 text-white sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-10 border-b border-white/10 pb-14">
          <p className="max-w-xl font-display text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Video. Websites. <em className="text-brand">Editors.</em>
          </p>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold transition hover:bg-brand-dark">
            Start a project <ArrowRight className="size-4" />
          </a>
        </div>
        <div className="grid gap-10 py-12 sm:grid-cols-3">
          <div>
            <p className="text-lg font-semibold">{site.name}</p>
            <p className="mt-2 text-sm text-white/55">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Explore</p>
            <ul className="space-y-2 text-sm text-white/75">{nav.map((n) => <li key={n.label}><a href={n.href} className="hover:text-white">{n.label}</a></li>)}</ul>
          </nav>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Offerings</p>
            <ul className="space-y-2 text-sm text-white/75">{offerings.map((o) => <li key={o.no}><a href={o.href} className="hover:text-white">{o.title}</a></li>)}</ul>
          </div>
        </div>
        <p className="text-xs text-white/40">© 2026 {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
