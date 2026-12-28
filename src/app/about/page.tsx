import type { Metadata } from "next";
import Image from "next/image";
import { ArrowButton } from "@/components/ArrowButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Cannabis Email Lists",
  description:
    "Cannabis Email Lists is the AmeriList practice for opt-in cannabis email files, mailing lists, and audience targeting. List work since 2002.",
  path: "/about",
  image: "/images/about/about.jpg",
});

const pillars = [
  {
    n: "01",
    title: "The inbox comes first",
    body: "We build cannabis email lists for adult consumers, then add mail, phone, and digital when the campaign needs another touch.",
  },
  {
    n: "02",
    title: "Counts before a file",
    body: "You see how many records exist in your market before you commit. Geography, audience, and channel all change the number.",
  },
  {
    n: "03",
    title: "AmeriList since 2002",
    body: "The cannabis practice is newer. The audience and direct marketing work underneath it has been running for more than twenty years.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      <ScrollEffects>
        <Header overDark />
        <PageHero
          title={
            <h1 className="break-words text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-frost sm:text-[48px] md:text-[56px]">
              The AmeriList practice for cannabis email lists.
            </h1>
          }
        >
          <p className="text-base leading-7 text-frost/80">
            A division of AmeriList, built for marketers who need adult cannabis and CBD
            audiences they can actually email, mail, and follow up.
          </p>
          <ArrowButton href="/contact#contact-form" variant="frost">
            Request free counts
          </ArrowButton>
        </PageHero>

        <section data-reveal className="bg-white py-16 md:py-24">
          <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-10 px-5 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:gap-16 md:px-10">
            <div data-reveal-child className="min-w-0 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
                The work
              </p>
              <h2 className="max-w-[520px] break-words text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[42px]">
                Lists for marketers who sell cannabis.
              </h2>
              <div className="space-y-4 text-[15px] leading-7 text-foreground/75 md:text-base">
                <p>
                  Dispensaries, product brands, delivery services, and agencies come here when
                  platform ads stall and a broad consumer file wastes the send. We narrow to
                  adults whose interests and purchases match the offer.
                </p>
                <p>
                  AmeriList has compiled audience data since 2002. Cannabis Email Lists is that
                  practice, pointed at this category and at the inbox first.
                </p>
              </div>
            </div>

            <div data-reveal-child className="relative aspect-[4/3] overflow-hidden rounded-[28px] md:aspect-[5/4]">
              <Image
                src="/images/about/about.jpg"
                alt="Dispensary consultation at a retail cannabis counter"
                fill
                priority
                unoptimized
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 560px"
              />
            </div>
          </div>
        </section>

        <section data-reveal className="bg-mist py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <h2 data-reveal-child className="mb-12 max-w-[560px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[42px]">
              What stays the same on every campaign.
            </h2>

            <div className="grid gap-4 md:grid-cols-3">
              {pillars.map((item) => (
                <article key={item.n} data-reveal-child className="lift-card rounded-[22px] border border-transparent bg-white p-6">
                  <p className="lift-card__index mb-4 text-xs font-semibold tracking-[0.18em] text-leaf">{item.n}</p>
                  <h3 className="mb-3 text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
                  <p className="text-[15px] leading-6 text-foreground/70">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section data-reveal className="bg-white py-16 md:py-24">
          <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-10">
            <div data-reveal-child className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
              <Image
                src="/images/blog/direct-mail-hero.jpg"
                alt="Marketing team planning a cannabis campaign"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 560px"
              />
            </div>
            <div data-reveal-child className="space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
                Since 2002
              </p>
              <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[40px]">
                AmeriList experience, aimed at this category.
              </h2>
              <div className="space-y-4 text-[15px] leading-7 text-foreground/75 md:text-base">
                <p>
                  Since 2002, AmeriList has helped businesses reach the people most likely to
                  respond, with audience data built for email, mail, phone, and digital.
                </p>
                <p>
                  Cannabis Email Lists uses that same practice for adult cannabis and CBD
                  consumers, with free counts so you can size the market before a campaign starts.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <ArrowButton href="/services" variant="navy">
                  See services
                </ArrowButton>
                <ArrowButton href="/contact" variant="outline-dark">
                  Book a call
                </ArrowButton>
              </div>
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
