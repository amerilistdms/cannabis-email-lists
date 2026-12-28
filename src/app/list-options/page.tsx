import type { Metadata } from "next";
import { ArrowButton } from "@/components/ArrowButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhotoHero } from "@/components/PhotoHero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cannabis Email and Mailing List Options",
  description:
    "Reach cannabis users, medical patients, CBD buyers, investors, lifestyle enthusiasts, industry professionals, and local dispensary markets.",
  path: "/list-options",
  image: "/images/crystalweed-cannabis-bLSYpTleTl0-unsplash.jpg",
});

const lists = [
  {
    title: "Cannabis Users List",
    copy: "Adult consumers identified through cannabis-related behavior, survey, and interest indicators.",
  },
  {
    title: "Medical Marijuana Patients List",
    copy: "Segments associated with medical cannabis interest and healthcare-oriented product use.",
  },
  {
    title: "CBD Users List",
    copy: "Buyers of CBD oils, gummies, topicals, and related wellness products.",
  },
  {
    title: "Cannabis Investors List",
    copy: "Adults following cannabis stocks, industry growth, and related investment topics.",
  },
  {
    title: "Cannabis Lifestyle Enthusiasts",
    copy: "Consumers engaged with cannabis media, events, products, and culture.",
  },
  {
    title: "Cannabis Industry Professionals",
    copy: "People working in cultivation, retail, manufacturing, and related cannabis businesses.",
  },
  {
    title: "Dispensary Customer Audiences",
    copy: "Audiences tied to dispensary visits, delivery use, and local retail engagement.",
  },
  {
    title: "Geographic Cannabis Markets",
    copy: "Counts cut by state, county, city, ZIP Code, or a dispensary trade area.",
  },
];

export default function ListOptionsPage() {
  return (
    <main className="flex-1">
      <ScrollEffects>
        <Header overDark />
        <PhotoHero
          image="/images/crystalweed-cannabis-bLSYpTleTl0-unsplash.jpg"
          alt="Hands holding a cannabis product jar and flower"
          eyebrow="List options"
          objectPosition="center 68%"
          title={
            <h1 className="break-words text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-frost sm:text-[48px] md:text-[58px]">
              The audiences you can email and mail.
            </h1>
          }
        >
          <p className="text-base leading-7 text-frost/80">
            Segments built from interest, purchase signals, business type, and geography, so
            the file matches the offer and the market you actually serve.
          </p>
          <ArrowButton href="/contact#contact-form" variant="frost">
            Request free counts
          </ArrowButton>
        </PhotoHero>

        <section data-reveal className="bg-background px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto grid w-full max-w-[1120px] gap-4 sm:grid-cols-2">
            {lists.map((item, index) => (
              <article
                key={item.title}
                data-reveal-child
                className="lift-card rounded-2xl border border-navy/8 bg-frost p-6 md:p-8"
              >
                <p className="lift-card__index mb-3 text-xs font-semibold tracking-[0.18em] text-leaf">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mb-3 text-xl font-semibold tracking-[-0.02em]">{item.title}</h2>
                <p className="text-[15px] leading-7 text-foreground/70">{item.copy}</p>
              </article>
            ))}
          </div>
        </section>
        <div data-reveal>
          <Footer />
        </div>
      </ScrollEffects>
    </main>
  );
}
