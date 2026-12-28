import type { Metadata } from "next";
import { ArrowButton } from "@/components/ArrowButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhotoHero } from "@/components/PhotoHero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cannabis List and Outreach Services",
  description:
    "Cannabis email lists, mailing lists, audience profiling, modeling, data enhancement, and multichannel support from AmeriList.",
  path: "/services",
  image: "/images/pot-head-coffee-nK_yoE7gYtY-unsplash.jpg",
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
        <PhotoHero
          image="/images/pot-head-coffee-nK_yoE7gYtY-unsplash.jpg"
          alt="Notebook, coffee, and a CBD coffee bag on a wooden table"
          eyebrow="List work and campaign support"
          objectPosition="center 45%"
          title={
            <h1 className="break-words text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-frost sm:text-[50px] md:text-[60px]">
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
        </PhotoHero>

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
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((item, index) => (
                <article
                  key={item.title}
                  data-reveal-child
                  className="lift-card rounded-2xl border border-navy/8 bg-frost p-6 md:p-8"
                >
                  <p className="lift-card__index mb-4 text-xs font-semibold tracking-[0.16em] text-leaf">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mb-2 text-xl font-semibold tracking-[-0.02em]">{item.title}</h2>
                  <p className="text-sm leading-6 text-foreground/70">{item.copy}</p>
                </article>
              ))}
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
