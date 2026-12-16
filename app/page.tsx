import { Hero } from "@/components/sections/hero";
import { Intro, Offerings } from "@/components/sections/intro-offerings";
import { VideoWork } from "@/components/sections/video-work";
import { WebWork } from "@/components/sections/web-work";
import { Academy } from "@/components/sections/academy";
import { About } from "@/components/sections/about";
import { Contact, Footer } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="w-full flex-1 bg-white font-body text-ink">
      <Hero />
      <Intro />
      <Offerings />
      <VideoWork />
      <WebWork />
      <Academy />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
