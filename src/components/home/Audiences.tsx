import Image from "next/image";
import Link from "next/link";

const audiences = [
  {
    title: "Cannabis users",
    copy: "Adult consumers identified through lifestyle, survey, and behavioral indicators tied to cannabis use.",
  },
  {
    title: "CBD buyers",
    copy: "People who purchase CBD oils, gummies, topicals, and related wellness products.",
  },
  {
    title: "Medical patients",
    copy: "Audiences associated with medical cannabis interest and healthcare-oriented product use.",
  },
  {
    title: "Cannabis investors",
    copy: "Consumers following cannabis as a market, useful for events, media, and industry offers.",
  },
  {
    title: "Cannabis enthusiasts",
    copy: "Highly engaged adults with demonstrated interest in cannabis culture, products, and content.",
  },
  {
    title: "Dispensary shoppers",
    copy: "Segments built around retail cannabis visits, delivery use, and local store engagement.",
  },
];

export function Audiences() {
  return (
    <section className="bg-mist">
      <div data-reveal className="mx-auto w-full max-w-[1120px] px-5 py-16 md:px-10 md:py-24">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal-child className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
              The buyers
            </p>
            <h2
              data-reveal-child
              className="max-w-[520px] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[42px]"
            >
              Adults already buying cannabis and CBD.
            </h2>
          </div>
          <Link
            data-reveal-child
            href="/list-options"
            className="text-sm font-semibold text-leaf hover:text-navy-hero"
          >
            See every list option →
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
          <figure data-reveal-child className="relative aspect-[4/5] overflow-hidden rounded-[8px] lg:sticky lg:top-24">
            <Image
              src="/images/pot-head-coffee-nK_yoE7gYtY-unsplash.jpg"
              alt="Notebook, coffee, and a CBD coffee bag on a wooden table"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 440px"
            />
          </figure>

          <ol className="divide-y divide-navy/10 border-y border-navy/10">
            {audiences.map((item, index) => (
              <li
                key={item.title}
                data-reveal-child
                className="grid gap-2 py-5 transition-colors duration-200 hover:bg-background/70 sm:grid-cols-[56px_1fr] sm:gap-5 sm:px-2"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-leaf">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-foreground/65">{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
