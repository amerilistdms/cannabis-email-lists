import type { Metadata } from "next";
import { BlogIndex } from "@/components/BlogIndex";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhotoHero } from "@/components/PhotoHero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cannabis Email List Insights",
  description:
    "Notes on cannabis email lists, mailing lists, and audience data for dispensaries, brands, and agencies.",
  path: "/blog",
  image: "/images/shelby-ireland-GHVBpTkSqfs-unsplash.jpg",
});

export default function BlogPage() {
  return (
    <main className="flex-1">
      <ScrollEffects>
        <Header overDark />
        <PhotoHero
          image="/images/shelby-ireland-GHVBpTkSqfs-unsplash.jpg"
          alt="Cannabis magazine with flower on a wooden table"
          eyebrow="Blog"
          objectPosition="center 45%"
          title={
            <h1 className="break-words text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-frost sm:text-[48px] md:text-[56px]">
              Notes on cannabis lists.
            </h1>
          }
        >
          <p className="text-base leading-7 text-frost/80">
            Practical notes on email lists, mailing lists, and audience data for adult cannabis
            and CBD campaigns.
          </p>
        </PhotoHero>
        <BlogIndex />
        <div data-reveal>
          <Footer />
        </div>
      </ScrollEffects>
    </main>
  );
}
