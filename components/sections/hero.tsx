"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { nav, site } from "@/lib/content";
import { MobileHero } from "./mobile-hero";
import { asset } from "@/lib/asset";

export function Hero() {
  const [reel, setReel] = useState(false);
  useEffect(() => {
    if (!reel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setReel(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [reel]);

  return (
    <div id="top">
      <MobileHero onWatch={() => setReel(true)} />
      <div className="hidden lg:block">
      <OrbitHero
        brand={site.name}
        logoSrc={asset("/kay-logo-mark.webp")}
        heroImageSrc={asset("/kay-hero.webp")}
        navItems={nav.map((n) => n.label)}
        navHrefs={nav.map((n) => n.href)}
        navCta="Enquire now"
        navCtaHref="#contact"
        titleLine1="We create films,"
        titleLine2="websites & editors."
        subtitle={"K Creative is a creative agency and learning platform for\nvideo production, website design and video-editing education."}
        primaryCta="Start a project"
        primaryHref="#contact"
        secondaryCta="Watch showreel"
        onSecondaryClick={() => setReel(true)}
        leftCard={{ title: "Video production\nthat gets noticed.", text: "Brand films, ads and\nsocial content." }}
        rightCard={{ title: "Learn video\nediting with us.", text: "Recorded courses &\n30-day live training." }}
        ringCards={[
          ["Video", "Films, ads & reels."],
          ["Courses", "Learn at your pace."],
          ["Web Design", "Sites for cafés & brands."],
          ["Live", "30-day batch."],
          ["Showreel", "100+ projects."],
          ["Academy", "Learn with us."],
        ]}
        badgeText="K CREATIVE • AGENCY • ACADEMY • "
        cornerLeft={"50–100+ video projects\nfor brands and cafés."}
        cornerRight={"Four offerings.\nOne creative studio."}
      />
      </div>

      {reel && (
        <div role="dialog" aria-modal="true" aria-label="K Creative showreel" onClick={() => setReel(false)} className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4 animate-in fade-in duration-200">
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-5xl">
            <div className="aspect-video overflow-hidden rounded-2xl bg-black">
              {site.showreelUrl ? (
                /\.(mp4|webm|mov)(\?|$)/i.test(site.showreelUrl) ? (
                  <video src={site.showreelUrl} controls autoPlay playsInline className="size-full" />
                ) : (
                  <iframe src={site.showreelUrl} title="K Creative showreel" allow="autoplay; fullscreen" allowFullScreen className="size-full" />
                )
              ) : (
                <div className="grid size-full place-items-center text-center text-white">
                  <div>
                    <p className="text-xl font-medium">Showreel coming soon</p>
                    <p className="mt-1 text-sm text-white/60">Set site.showreelUrl in lib/content.ts to the 30–45 s intro video.</p>
                  </div>
                </div>
              )}
            </div>
            <button type="button" onClick={() => setReel(false)} aria-label="Close" className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="size-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
