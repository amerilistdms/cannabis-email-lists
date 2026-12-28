import type { Metadata } from "next";
import Image from "next/image";
import { ArrowButton } from "@/components/ArrowButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHero } from "@/components/PageHero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cannabis List and Outreach Services",
  description:
    "Cannabis email lists, mailing lists, audience profiling, modeling, data enhancement, and multichannel support from AmeriList.",
  path: "/services",
});

const services = [
  {
    title: "Cannabis Consumer Lists",
    copy: "Adult audiences selected by cannabis interest, CBD purchase signals, geography, and lifestyle indicators.",
  },
  {
    title: "Cannabis Email Lists",
    copy: "Opt-in email files for marketers who need a direct line to consumers already in the category.",
  },
  {
    title: "Cannabis Mailing Lists",
    copy: "Household records for postcards, menus, and local offers in legal markets and dispensary trade areas.",
  },
  {
    title: "Audience Profiling",
    copy: "A clear picture of the customers who already respond, so the next file looks like them.",
  },
  {
    title: "Audience Modeling",
    copy: "Lookalikes built from your buyers, not from a generic adult interest file.",
  },
  {
    title: "Data Enhancement",
    copy: "Append email, postal, phone, and demographic detail to the names you already have.",
  },
  {
    title: "Custom Audience Development",
    copy: "A file cut to the product, the state, and the channel you actually plan to use.",
  },
  {
    title: "Multichannel Marketing",
    copy: "Email, mail, phone, and digital kept on one audience so the campaign stays consistent.",
  },
];

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <ScrollEffects>
        <Header overDark />
        <PageHero
          title={
            <h1 className="break-words text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-frost sm:text-[48px] md:text-[56px]">
              Lists, email, and campaign support.
            </h1>
          }
        >
          <p className="text-base leading-7 text-frost/80">
            Cannabis Email Lists builds the audience and supports the outreach, so dispensaries
            and brands can acquire customers without relying on restricted ad platforms.
          </p>
          <ArrowButton href="/contact#contact-form" variant="frost">
            Request a consultation
          </ArrowButton>
        </PageHero>

        <section data-reveal className="bg-white pt-16 md:pt-24">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <figure data-reveal-child className="relative aspect-[2/1] overflow-hidden rounded-[28px]">
              <Image
                src="/images/home/Digital Audience Targeting.jpg"
                alt="Marketer reviewing audience targeting on a laptop"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1120px) 100vw, 1120px"
              />
            </figure>
          </div>
        </section>

        <section data-reveal className="bg-white py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <ol className="grid gap-4 sm:grid-cols-2">
              {services.map((item, index) => (
                <li key={item.title} data-reveal-child className="lift-card rounded-2xl border border-navy/8 bg-mist/50 p-6 md:p-8">
                  <p className="lift-card__index mb-4 text-xs font-semibold tracking-[0.16em] text-leaf">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mb-2 text-xl font-semibold tracking-[-0.02em]">{item.title}</h2>
                  <p className="text-sm leading-6 text-foreground/70">{item.copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <div data-reveal>
          <Footer />
        </div>
      </ScrollEffects>
    </main>
  );
}
