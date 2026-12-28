import type { Metadata } from "next";
import Image from "next/image";
import { ArrowButton } from "@/components/ArrowButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";
import "./services-hero.css";

export const metadata: Metadata = createPageMetadata({
  title: "Cannabis List and Outreach Services",
  description:
    "Cannabis email lists, mailing lists, audience profiling, modeling, data enhancement, and multichannel support from AmeriList.",
  path: "/services",
  image: "/images/obi-KW0rZJojScM-unsplash.jpg",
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
        <section className="services-hero" aria-label="Services hero">
          <div className="services-hero__photo">
            <Image
              src="/images/obi-KW0rZJojScM-unsplash.jpg"
              alt="Desk with a keyboard, phone, watch, and a cannabis product jar"
              fill
              loading="eager"
              fetchPriority="high"
              className="object-cover object-[center_40%]"
              sizes="100vw"
            />
          </div>
          <div className="services-hero__fade" aria-hidden />
          <div className="services-hero__grain" aria-hidden />
          <div className="services-hero__stage">
            <div data-hero className="mx-auto w-full max-w-[1120px] px-5 pb-14 md:px-10 md:pb-16">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
                List work and campaign support
              </p>
              <h1 className="max-w-[720px] break-words text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-frost sm:text-[50px] md:text-[60px]">
                Lists, email, and campaign support.
              </h1>
              <p className="mt-5 max-w-[520px] text-base leading-7 text-frost/80">
                Cannabis Email Lists builds the audience and supports the outreach, so dispensaries
                and brands can acquire customers without relying on restricted ad platforms.
              </p>
              <div className="mt-8">
                <ArrowButton href="/contact#contact-form" variant="frost">
                  Request a consultation
                </ArrowButton>
              </div>
            </div>
          </div>
        </section>

        <section data-reveal className="bg-background py-16 md:py-24">
          <div className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
            <div className="mb-10 max-w-[560px]">
              <p data-reveal-child className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
                What we build
              </p>
              <h2 data-reveal-child className="text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] md:text-[40px]">
                Eight services, one audience file.
              </h2>
            </div>
            <ol className="divide-y divide-navy/10 border-y border-navy/10">
              {services.map((item, index) => (
                <li
                  key={item.title}
                  data-reveal-child
                  className="grid gap-2 py-6 transition-colors duration-200 hover:bg-mist/70 sm:grid-cols-[64px_minmax(0,280px)_1fr] sm:items-baseline sm:gap-6 sm:px-2"
                >
                  <p className="text-xs font-semibold tracking-[0.16em] text-leaf">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="text-lg font-semibold tracking-[-0.02em]">{item.title}</h2>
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
