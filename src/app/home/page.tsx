import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollEffects } from "@/components/ScrollEffects";
import { Accuracy } from "@/components/home/Accuracy";
import { Audiences } from "@/components/home/Audiences";
import { CtaSection } from "@/components/home/CtaSection";
import { Hero } from "@/components/home/Hero";
import { Solutions } from "@/components/home/Solutions";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cannabis Email Lists for Adult Consumers",
  description:
    "Reach adult cannabis and CBD consumers with opt-in email lists, mailing lists, and matched audiences from AmeriList. Request free counts for your market.",
  path: "/home",
  image: "/images/homehero.jpg",
});

export default function HomePage() {
  return (
    <main className="flex-1">
      <ScrollEffects>
        <Header overDark />
        <Hero />
        <WhyChooseUs />
        <Audiences />
        <Solutions />
        <Accuracy />
        <CtaSection />
        <div data-reveal>
          <Footer />
        </div>
      </ScrollEffects>
    </main>
  );
}
