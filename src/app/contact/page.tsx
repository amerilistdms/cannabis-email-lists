import type { Metadata } from "next";
import Image from "next/image";
import { ArrowButton } from "@/components/ArrowButton";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Request Cannabis List Counts",
  description:
    "Request free cannabis email and mailing list counts, book a call, or ask AmeriList about audience targeting for your campaign.",
  path: "/contact",
  image: "/images/pot-head-coffee-nK_yoE7gYtY-unsplash.jpg",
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
        <Header overDark={false} />

        <section className="relative overflow-hidden bg-background pt-20" aria-label="Contact hero">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 42% 55% at 0% 20%, rgba(197,106,58,0.14), transparent 58%), radial-gradient(ellipse 36% 48% at 100% 80%, rgba(212,180,131,0.24), transparent 55%)",
            }}
          />
          <div className="relative mx-auto grid w-full max-w-[1120px] items-center gap-10 px-5 pb-12 pt-10 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-14 md:px-10 md:pb-16 md:pt-14">
            <figure data-hero className="relative order-2 min-h-[260px] overflow-hidden rounded-[36px_4px_36px_4px] md:order-1 md:min-h-[440px]">
              <Image
                src="/images/pot-head-coffee-nK_yoE7gYtY-unsplash.jpg"
                alt="Notebook, coffee, and a CBD coffee bag on a wooden table"
                fill
                loading="eager"
                fetchPriority="high"
                className="object-cover object-[center_40%]"
                sizes="(max-width: 768px) 100vw, 520px"
              />
            </figure>
            <div className="order-1 md:order-2">
              <p data-hero className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
                Free counts
              </p>
              <h1
                data-hero
                className="break-words text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] sm:text-[46px] md:text-[54px]"
              >
                Tell us who you need to reach.
              </h1>
              <p data-hero className="mt-5 max-w-[460px] text-base leading-7 text-foreground/72">
                Share the audience, the market, and the channel. We come back with counts and a
                way to reach those adult cannabis and CBD consumers.
              </p>
              <div data-hero className="mt-8 flex flex-wrap gap-3">
                <ArrowButton href="tel:+18004572899" variant="outline-dark">
                  Call 1-800-457-2899
                </ArrowButton>
                <ArrowButton href="#contact-form" variant="navy">
                  Request free counts
                </ArrowButton>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-navy-hero py-12 text-frost md:py-14">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-sand">
              What we cover on a first call
            </p>
            <ol className="grid gap-x-10 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
              {topics.map((item, index) => (
                <li key={item} className="flex gap-3 border-t border-frost/12 pt-4 text-sm text-frost/80">
                  <span className="font-semibold text-sand">{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact-form" data-reveal className="bg-mist py-16 md:py-20">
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

            <div data-reveal-child className="rounded-[8px] border border-navy/10 bg-frost px-4 py-6 md:px-8 md:py-8">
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
