import Link from "next/link";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-leaf px-5 py-16 text-frost md:px-10 md:py-20">
      <div
        data-reveal
        className="relative mx-auto flex w-full max-w-[1120px] flex-col gap-8 md:flex-row md:items-end md:justify-between"
      >
        <div data-reveal-child className="max-w-[640px]">
          <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[40px]">
            See how many inboxes you can reach.
          </h2>
          <p className="mt-4 max-w-[520px] text-base leading-7 text-frost/85">
            Tell us the audience and the market. We come back with free counts and a
            recommendation for email, mail, or both.
          </p>
        </div>
        <Link
          data-reveal-child
          href="/contact#contact-form"
          className="inline-flex w-fit shrink-0 rounded-full bg-navy-hero px-5 py-3 text-sm font-semibold text-frost transition-colors hover:bg-navy"
        >
          Request counts now
        </Link>
      </div>
    </section>
  );
}
