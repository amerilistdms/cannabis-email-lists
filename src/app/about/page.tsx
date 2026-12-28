import type { Metadata } from "next";
import Image from "next/image";
import { ArrowButton } from "@/components/ArrowButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Cannabis Email Lists",
  description:
    "Cannabis Email Lists is the AmeriList practice for opt-in cannabis email files, mailing lists, and audience targeting. List work since 2002.",
  path: "/about",
  image: "/images/cova-software-kx9jGa2DLDk-unsplash.jpg",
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
        <Header overDark={false} />

        <section className="relative overflow-hidden bg-background pt-20" aria-label="About hero">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={{
              background:
                "radial-gradient(ellipse 50% 60% at 90% 0%, rgba(197,106,58,0.14), transparent 58%), radial-gradient(ellipse 40% 50% at 0% 80%, rgba(212,180,131,0.22), transparent 55%)",
            }}
          />
          <div className="relative mx-auto w-full max-w-[1120px] px-5 pb-10 pt-10 md:px-10 md:pb-14 md:pt-14">
            <p data-hero className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
              About the practice
            </p>
            <h1
              data-hero
              className="max-w-[760px] break-words text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] sm:text-[48px] md:text-[58px]"
            >
              The AmeriList practice for cannabis email lists.
            </h1>
            <div data-hero className="mt-8 flex max-w-[640px] flex-col items-start gap-6">
              <p className="text-base leading-7 text-foreground/72">
                A division of AmeriList, built for marketers who need adult cannabis and CBD
                audiences they can actually email, mail, and follow up.
              </p>
              <ArrowButton href="/contact#contact-form" variant="navy" className="shrink-0">
                Request free counts
              </ArrowButton>
            </div>
          </div>
          <figure data-hero className="relative mx-auto h-[240px] w-full max-w-[1280px] overflow-hidden md:h-[420px]">
            <Image
              src="/images/cova-software-kx9jGa2DLDk-unsplash.jpg"
              alt="Dispensary staff reviewing a customer order at the counter"
              fill
              loading="eager"
              fetchPriority="high"
              className="object-cover object-[center_35%]"
              sizes="100vw"
            />
          </figure>
        </section>

        <section data-reveal className="bg-background py-16 md:py-24">
          <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-10 px-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-10">
            <div data-reveal-child>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">The work</p>
              <h2 className="mt-3 max-w-[420px] text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[40px]">
                Lists for marketers who sell cannabis.
              </h2>
            </div>
            <div data-reveal-child className="space-y-4 text-[15px] leading-7 text-foreground/75 md:text-base">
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
        </section>

        <section data-reveal className="bg-navy-hero py-16 text-frost md:py-24">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <h2 data-reveal-child className="mb-12 max-w-[560px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[42px]">
              What stays the same on every campaign.
            </h2>
            <ol className="divide-y divide-frost/12 border-y border-frost/12">
              {pillars.map((item) => (
                <li
                  key={item.n}
                  data-reveal-child
                  className="grid gap-3 py-7 md:grid-cols-[80px_minmax(0,280px)_1fr] md:items-start md:gap-8"
                >
                  <p className="text-xs font-semibold tracking-[0.18em] text-sand">{item.n}</p>
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
                  <p className="text-[15px] leading-6 text-frost/70">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section data-reveal className="bg-mist py-16 md:py-24">
          <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-10">
            <div data-reveal-child className="relative aspect-[4/5] overflow-hidden rounded-[4px_36px_4px_36px] md:aspect-[5/6]">
              <Image
                src="/images/pot-head-coffee-nK_yoE7gYtY-unsplash.jpg"
                alt="Notebook, coffee, and a CBD coffee bag on a wooden table"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 560px"
              />
            </div>
            <div data-reveal-child className="space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">Since 2002</p>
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
