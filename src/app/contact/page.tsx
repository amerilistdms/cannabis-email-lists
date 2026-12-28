import type { Metadata } from "next";
import { ArrowButton } from "@/components/ArrowButton";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhotoHero } from "@/components/PhotoHero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Request Cannabis List Counts",
  description:
    "Request free cannabis email and mailing list counts, book a call, or ask AmeriList about audience targeting for your campaign.",
  path: "/contact",
  image: "/images/home/possiblehero.jpg",
});

const topics = [
  "The audience you want to reach",
  "States, cities, or trade areas",
  "Email, mail, phone, or digital",
  "Available record counts",
  "Pricing for the file or campaign",
  "A recommended next step",
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      <ScrollEffects>
        <Header overDark />
        <PhotoHero
          image="/images/home/possiblehero.jpg"
          alt="Dispensary staff showing cannabis products at the counter"
          eyebrow="Free counts"
          objectPosition="center 40%"
          title={
            <h1 className="break-words text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-frost sm:text-[46px] md:text-[54px]">
              Tell us who you need to reach.
            </h1>
          }
        >
          <p className="text-base leading-7 text-frost/80">
            Share the audience, the market, and the channel. We come back with counts and a
            way to reach those adult cannabis and CBD consumers.
          </p>
          <div className="flex flex-wrap gap-3">
            <ArrowButton href="tel:+18004572899" variant="outline-white">
              Call 1-800-457-2899
            </ArrowButton>
            <ArrowButton href="#contact-form" variant="frost">
              Request free counts
            </ArrowButton>
          </div>
        </PhotoHero>

        <section className="bg-mist py-12 md:py-16">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-leaf">
              What we cover on a first call
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {topics.map((item, index) => (
                <li key={item} className="lift-card rounded-2xl border border-navy/8 bg-frost px-5 py-4 text-sm text-foreground/75">
                  <span className="mr-2 font-semibold text-leaf">{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact-form" data-reveal className="bg-background py-16 md:py-20">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <div data-reveal-child className="mb-10 max-w-[640px]">
              <h2 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[42px]">
                Send the campaign details.
              </h2>
              <p className="mt-4 text-base leading-7 text-foreground/72">
                A few notes on the audience and the market are enough. We follow up with counts,
                pricing, and a recommendation.
              </p>
            </div>

            <div data-reveal-child className="rounded-[24px] border border-navy/10 bg-frost px-4 py-6 md:px-8 md:py-8">
              <ContactForm />
            </div>
          </div>
        </section>

        <div data-reveal>
          <Footer />
        </div>
      </ScrollEffects>
    </main>
  );
}
