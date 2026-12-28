import Link from "next/link";

const offerings = [
  {
    title: "Consumer email lists",
    description: "Opt-in cannabis and CBD files selected by interest, purchase signals, geography, and adult age.",
  },
  {
    title: "Permission email",
    description: "Send offers to people who agreed to hear from marketers in this category.",
  },
  {
    title: "Postal mailing lists",
    description: "Household files for postcards, menus, and local offers aimed at adult consumers.",
  },
  {
    title: "Phone numbers",
    description: "Phone records for follow-up when a campaign needs a conversation after email or mail.",
  },
  {
    title: "Digital audiences",
    description: "Matched and modeled segments for the channels where adult cannabis buyers already spend time.",
  },
  {
    title: "Customer matching",
    description: "Match your customer file to a wider audience of people who buy like your best accounts.",
  },
  {
    title: "Direct mail support",
    description: "Audience selection, data, and campaign support for mail that lands in the same markets as your email.",
  },
  {
    title: "Modeling and profiling",
    description: "Profile the customers who already respond, then expand into lookalikes built from that pattern.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div data-reveal className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              data-reveal-child
              className="max-w-[560px] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[42px]"
            >
              Email still reaches cannabis buyers when ads stall.
            </h2>
            <p data-reveal-child className="mt-5 max-w-[480px] text-[15px] leading-7 text-foreground/70">
              Lists are the start. The rest is the outreach that turns an adult consumer into a
              customer for a dispensary, brand, or delivery service.
            </p>
          </div>
          <Link
            data-reveal-child
            href="/services"
            className="inline-flex w-fit rounded-full bg-navy-hero px-5 py-3 text-sm font-semibold text-frost transition-colors hover:bg-leaf"
          >
            All list services
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {offerings.map((item, index) => (
            <article
              key={item.title}
              data-reveal-child
              className="lift-card rounded-2xl border border-navy/8 bg-frost p-6"
            >
              <p className="lift-card__index mb-4 text-xs font-semibold tracking-[0.18em] text-leaf">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mb-2 text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
              <p className="text-sm leading-6 text-foreground/70">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
