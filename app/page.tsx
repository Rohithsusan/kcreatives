import { Hero } from "@/components/sections/hero";
import { Intro, Offerings } from "@/components/sections/intro-offerings";
import { VideoWork } from "@/components/sections/video-work";
import { WebWork } from "@/components/sections/web-work";
import { Academy } from "@/components/sections/academy";
import { About } from "@/components/sections/about";
import { Contact, Footer } from "@/components/sections/contact";
import { ExpandIn, Marquee, ScrollProgress } from "@/components/immersive/scroll-fx";

export default function Home() {
  return (
    <main className="w-full flex-1 bg-white font-body text-ink">
      <ScrollProgress />
      <Hero />
      <Intro />
      <Offerings />
      <Marquee words={["Video", "Websites", "Courses", "Live training"]} className="bg-neutral-50" />
      <VideoWork />
      <WebWork />
      <ExpandIn className="bg-neutral-50">
        <Academy />
      </ExpandIn>
      <Marquee words={["Create", "Edit", "Learn", "Grow"]} />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
