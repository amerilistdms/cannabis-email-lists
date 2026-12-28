import Image from "next/image";
import Link from "next/link";
import { ArrowButton } from "@/components/ArrowButton";
import "./home-hero.css";

export function Hero() {
  return (
    <section className="mail-hero" aria-label="Homepage hero">
      <div className="mail-hero__photo">
        <Image
          src="/images/crystalweed-cannabis-5O5wSfI06tE-unsplash.jpg"
          alt="Marketer at a desk with a cannabis-branded mug and keyboard"
          fill
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[center_40%]"
          sizes="100vw"
        />
        <div className="mail-hero__photo-fade" aria-hidden />
      </div>
      <div className="mail-hero__atmosphere" aria-hidden />
      <div className="mail-hero__grain" aria-hidden />
      <div className="mail-hero__vignette" aria-hidden />

      <div className="mail-hero__stage">
        <div className="relative mx-auto flex w-full max-w-[1180px] flex-1 items-end px-5 pb-16 pt-10 md:items-center md:px-10 md:pb-20 md:pt-8">
          <div data-hero className="min-w-0 max-w-[560px]">
            <p className="mb-5 max-w-[34rem] text-[11px] font-semibold uppercase tracking-[0.14em] text-leaf sm:tracking-[0.22em] md:text-xs">
              Opt-in lists for dispensaries, brands, and agencies
            </p>
            <h1 className="break-words text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-navy-hero sm:text-[48px] md:text-[60px]">
              Cannabis email lists
              <span className="font-display mt-1 block italic text-leaf">built for the inbox.</span>
            </h1>
            <p className="mt-6 max-w-[500px] text-base leading-7 text-foreground/72 md:text-lg md:leading-8">
              AmeriList compiles permission-based email files and matching mail, phone, and
              digital audiences so you can reach adult consumers who already buy cannabis and CBD.
            </p>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <ArrowButton href="/contact#contact-form" variant="navy">
                Request free counts
              </ArrowButton>
              <Link
                href="/services"
                className="text-sm font-semibold text-navy-hero/80 underline decoration-navy/25 underline-offset-4 transition-colors hover:text-leaf hover:decoration-leaf"
              >
                See how the lists are built
              </Link>
            </div>
            <p className="mt-4 text-sm text-foreground/45">Free market counts. No obligation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
