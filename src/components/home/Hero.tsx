import Link from "next/link";
import { ArrowButton } from "@/components/ArrowButton";
import { PhotoHero } from "@/components/PhotoHero";

export function Hero() {
  return (
    <PhotoHero
      tall
      image="/images/cova-software-kx9jGa2DLDk-unsplash.jpg"
      alt="Dispensary staff reviewing a customer order at the counter"
      eyebrow="Opt-in lists for dispensaries, brands, and agencies"
      objectPosition="center 35%"
      title={
        <h1 className="break-words text-[34px] font-semibold leading-[1.05] tracking-[-0.035em] text-frost sm:text-[48px] md:text-[60px]">
          Cannabis email lists
          <span className="font-display mt-1 block italic text-sand">built for the inbox.</span>
        </h1>
      }
    >
      <p className="text-base leading-7 text-frost/80 md:text-lg md:leading-8">
        AmeriList compiles permission-based email files and matching mail, phone, and
        digital audiences so you can reach adult consumers who already buy cannabis and CBD.
      </p>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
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
      <p className="text-sm text-frost/50">Free market counts. No obligation.</p>
    </PhotoHero>
  );
}
