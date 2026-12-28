import Image from "next/image";
import Link from "next/link";
import { ArrowButton } from "@/components/ArrowButton";
import "./home-hero.css";

export function Hero() {
  return (
    <section className="mail-hero" aria-label="Homepage hero">
      <div className="mail-hero__atmosphere" aria-hidden />
      <div className="mail-hero__grain" aria-hidden />
      <div className="mail-hero__vignette" aria-hidden />

      <div className="mail-hero__stage">
        <div className="relative mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-10 px-5 py-10 md:px-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,460px)] lg:gap-8 lg:py-8">
          <div data-hero className="min-w-0 max-w-[620px]">
            <p className="mb-5 max-w-[34rem] text-[11px] font-semibold uppercase tracking-[0.14em] text-sand sm:tracking-[0.22em] md:text-xs">
              Opt-in lists for dispensaries, brands, and agencies
            </p>
            <h1 className="break-words text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-frost sm:text-[48px] md:text-[60px]">
              Cannabis email lists
              <span className="font-display mt-1 block italic text-sand">built for the inbox.</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-base leading-7 text-frost/80 md:text-lg md:leading-8">
              AmeriList compiles permission-based email files and matching mail, phone, and
              digital audiences so you can reach adult consumers who already buy cannabis and CBD.
            </p>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <ArrowButton href="/contact#contact-form" variant="frost">
                Request free counts
              </ArrowButton>
              <Link
                href="/services"
                className="text-sm font-semibold text-frost/85 underline decoration-frost/35 underline-offset-4 transition-colors hover:text-frost hover:decoration-frost"
              >
                See how the lists are built
              </Link>
            </div>
            <p className="mt-4 text-sm text-frost/50">Free market counts. No obligation.</p>
          </div>

          <figure data-hero className="mail-hero__visual">
            <div className="mail-hero__frame">
              <Image
                src="/images/custom/blog-hero.jpg"
                alt="Marketer working through a cannabis email campaign"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 460px"
              />
            </div>
            <div className="mail-hero__chip glass-panel">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sand">
                Free counts
              </p>
              <p className="mt-1 text-sm font-semibold text-frost">Email, mail, or both</p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
