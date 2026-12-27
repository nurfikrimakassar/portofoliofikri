import type { Metadata } from "next";
import UpdateNav from "./_components/UpdateNav";
import Hero from "./_components/Hero";
import { Stats, StackMarquee } from "./_components/Stats";
import Services from "./_components/Services";
import Experience from "./_components/Experience";
import WorkCarousel from "./_components/WorkCarousel";
import InFrameMarquee from "./_components/InFrameMarquee";
import DesignGrid from "./_components/DesignGrid";
import Posts from "./_components/Posts";
import { Cta, Footer } from "./_components/CtaFooter";
import EditorChrome from "./_components/EditorChrome";
import Motion from "./_components/Motion";

// Test page for the homepage redesign: kept out of search so it never competes with "/".
export const metadata: Metadata = {
  title: { absolute: "Fikri — Homepage preview" },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function UpdatePage() {
  // Every section must stay a direct child of .page: EditorChrome measures their offsetTop.
  return (
    <div className="page">
      <UpdateNav />
      <Hero />
      <Stats />
      <StackMarquee />
      <Services />
      <Experience />
      <WorkCarousel />
      <InFrameMarquee />
      <DesignGrid />
      {/* Digital products section hidden until there is a real product (ProductCard.tsx is kept). */}
      <Posts />
      <Cta />
      <Footer />
      <EditorChrome />
      <Motion />
    </div>
  );
}
