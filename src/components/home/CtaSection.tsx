import Link from "next/link";

export function CtaSection() {
  return (
    <section className="bg-white px-5 py-16 md:px-10 md:py-24">
      <div
        data-reveal
        className="relative mx-auto flex w-full max-w-[1120px] flex-col gap-8 overflow-hidden rounded-[28px] bg-navy-hero px-7 py-12 text-frost md:flex-row md:items-end md:justify-between md:px-12 md:py-14"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 50% 80% at 0% 50%, rgba(61,138,88,0.28), transparent 60%), radial-gradient(ellipse 40% 60% at 100% 100%, rgba(201,180,138,0.16), transparent 55%)",
          }}
          aria-hidden
        />
        <div data-reveal-child className="relative max-w-[640px]">
          <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[40px]">
            See how many inboxes you can reach.
          </h2>
          <p className="mt-4 max-w-[520px] text-base leading-7 text-frost/75">
            Tell us the audience and the market. We come back with free counts and a
            recommendation for email, mail, or both.
          </p>
        </div>
        <Link
          data-reveal-child
          href="/contact#contact-form"
          className="relative inline-flex w-fit shrink-0 rounded-md bg-frost px-5 py-3 text-sm font-semibold text-navy-hero transition-colors hover:bg-white"
        >
          Request counts now
        </Link>
      </div>
    </section>
  );
}
