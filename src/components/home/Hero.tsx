import Image from "next/image";
import Link from "next/link";
import { ArrowButton } from "@/components/ArrowButton";
import "./home-hero.css";

export function Hero() {
  return (
    <section className="mail-hero" aria-label="Homepage hero">
      <div className="mail-hero__photo">
        <Image
          src="/images/custom/blog-hero.jpg"
          alt="Marketer working through a cannabis email campaign"
          fill
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[center_28%]"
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
        </div>
      </div>
    </section>
  );
}
