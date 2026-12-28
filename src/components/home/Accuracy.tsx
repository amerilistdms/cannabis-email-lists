const points = [
  {
    n: "01",
    title: "Broad files miss the buyer",
    body: "A general adult email list is not a cannabis list. Spend disappears on people who will never open a dispensary offer or a CBD launch.",
  },
  {
    n: "02",
    title: "Opt-in protects the send",
    body: "Permission-based records give campaigns a better chance of reaching the inbox, which matters in a category filters already treat with caution.",
  },
  {
    n: "03",
    title: "AmeriList since 2002",
    body: "Cannabis Email Lists sits on AmeriList audience work that has been running for more than twenty years. This category is newer than the list practice behind it.",
  },
];

export function Accuracy() {
  return (
    <section className="bg-background">
      <div data-reveal className="mx-auto w-full max-w-[1120px] px-5 py-20 md:px-10 md:py-28">
        <h2
          data-reveal-child
          className="max-w-[640px] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[42px]"
        >
          A tighter email list keeps the budget on buyers.
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {points.map((point) => (
            <article
              key={point.n}
              data-reveal-child
              className="lift-card rounded-2xl border border-navy/8 bg-frost p-6 md:p-7"
            >
              <p className="lift-card__index mb-4 text-xs font-semibold tracking-[0.18em] text-leaf">{point.n}</p>
              <h3 className="mb-3 text-lg font-semibold leading-snug tracking-[-0.02em]">{point.title}</h3>
              <p className="text-sm leading-6 text-foreground/70">{point.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
