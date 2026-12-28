import type { ReactNode } from "react";
import Image from "next/image";
import "./photo-hero.css";

type PhotoHeroProps = {
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  objectPosition?: string;
  tall?: boolean;
};

export function PhotoHero({
  image,
  alt,
  eyebrow,
  title,
  children,
  objectPosition = "center",
  tall = false,
}: PhotoHeroProps) {
  return (
    <section className={`photo-hero${tall ? " photo-hero--tall" : ""}`} aria-label="Page hero">
      <div className="photo-hero__photo">
        <Image
          src={image}
          alt={alt}
          fill
          loading="eager"
          fetchPriority="high"
          className="object-cover"
          style={{ objectPosition }}
          sizes="100vw"
        />
      </div>
      <div className="photo-hero__fade" aria-hidden />
      <div className="photo-hero__grain" aria-hidden />
      <div className="photo-hero__stage">
        <div data-hero className="mx-auto w-full max-w-[1120px] px-5 pb-14 md:px-10 md:pb-16">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
            {eyebrow}
          </p>
          <div className="max-w-[760px]">{title}</div>
          <div className="mt-5 max-w-[540px] space-y-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
