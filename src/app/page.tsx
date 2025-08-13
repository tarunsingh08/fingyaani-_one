import { AiSuggester } from "@/components/landing/ai-suggester";
import { CtaSection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { HeroSection } from "@/components/landing/hero-section";
import { InteractiveTimeline } from "@/components/landing/interactive-timeline";
import { Navbar } from "@/components/landing/navbar";
import { ProductShowcase } from "@/components/landing/product-showcase";
import { SocialProof } from "@/components/landing/social-proof";

export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductShowcase />
        <InteractiveTimeline />
        <AiSuggester />
        <SocialProof />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
