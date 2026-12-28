import type { Metadata } from "next";
import { ArrowButton } from "@/components/ArrowButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cannabis Email and Mailing List Options",
  description:
    "Reach cannabis users, medical patients, CBD buyers, investors, lifestyle enthusiasts, industry professionals, and local dispensary markets.",
  path: "/list-options",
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
        <Header overDark={false} />

        <section className="relative overflow-hidden bg-mist pt-20" aria-label="List options hero">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 46% 70% at 100% 0%, rgba(197,106,58,0.16), transparent 58%), linear-gradient(180deg, #efe6d8 0%, #f7f1e8 100%)",
            }}
          />
          <div className="relative mx-auto grid w-full max-w-[1120px] gap-10 px-5 pb-16 pt-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end md:px-10 md:pb-20 md:pt-16">
            <div>
              <p data-hero className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
                List options
              </p>
              <h1
                data-hero
                className="max-w-[680px] break-words font-display text-[42px] leading-[0.98] tracking-[-0.03em] text-navy-hero sm:text-[64px] md:text-[78px]"
              >
                The audiences you can email and mail.
              </h1>
            </div>
            <div data-hero className="space-y-6 md:pb-2">
              <p className="text-base leading-7 text-foreground/72">
                Segments built from interest, purchase signals, business type, and geography, so
                the file matches the offer and the market you actually serve.
              </p>
              <ArrowButton href="/contact#contact-form" variant="navy">
                Request free counts
              </ArrowButton>
            </div>
          </div>
        </section>

        <section data-reveal className="bg-background px-5 py-16 md:px-10 md:py-24">
          <ol className="mx-auto w-full max-w-[1120px] divide-y divide-navy/10 border-y border-navy/10">
            {lists.map((item, index) => (
              <li
                key={item.title}
                data-reveal-child
                className="grid gap-2 py-6 transition-colors duration-200 hover:bg-mist/80 sm:grid-cols-[72px_minmax(0,320px)_1fr] sm:items-baseline sm:gap-8 sm:px-2"
              >
                <p className="text-xs font-semibold tracking-[0.18em] text-leaf">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="text-xl font-semibold tracking-[-0.02em]">{item.title}</h2>
                <p className="text-[15px] leading-7 text-foreground/70">{item.copy}</p>
              </li>
            ))}
          </ol>
        </section>
        <div data-reveal>
          <Footer />
        </div>
      </ScrollEffects>
    </main>
  );
}
