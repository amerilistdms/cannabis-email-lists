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

        <div className="grid gap-4 md:grid-cols-2">
          {audiences.map((item, index) => (
            <article
              key={item.title}
              data-reveal-child
              className="lift-card rounded-[22px] border border-transparent bg-white p-6 shadow-[0_10px_30px_rgba(15,28,36,0.04)]"
            >
              <p className="lift-card__index mb-4 text-xs font-semibold tracking-[0.16em] text-leaf">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mb-2 text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
              <p className="text-sm leading-6 text-foreground/65">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
