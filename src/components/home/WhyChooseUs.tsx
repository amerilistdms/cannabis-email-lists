import Image from "next/image";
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
      <div data-reveal className="mx-auto grid w-full max-w-[1120px] gap-12 px-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-10">
        <div data-reveal-child className="relative min-h-[320px] overflow-hidden rounded-[8px] md:sticky md:top-24 md:min-h-[560px] md:self-start">
          <Image
            src="/images/cova-software-kx9jGa2DLDk-unsplash.jpg"
            alt="Dispensary staff reviewing a customer order at the counter"
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 480px"
          />
        </div>

        <div>
          <h2
            data-reveal-child
            className="max-w-[520px] text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[42px]"
          >
            Email still reaches cannabis buyers when ads stall.
          </h2>
          <p data-reveal-child className="mt-5 max-w-[460px] text-[15px] leading-7 text-foreground/70">
            Lists are the start. The rest is the outreach that turns an adult consumer into a
            customer for a dispensary, brand, or delivery service.
          </p>

          <ol className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
            {offerings.map((item, index) => (
              <li
                key={item.title}
                data-reveal-child
                className="grid gap-2 py-4 transition-colors duration-200 hover:bg-mist/80 sm:grid-cols-[48px_1fr] sm:gap-4 sm:px-2"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-leaf">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="text-base font-semibold tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-foreground/65">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div data-reveal-child className="mt-8">
            <Link
              href="/services"
              className="inline-flex rounded-full bg-navy-hero px-5 py-3 text-sm font-semibold text-frost transition-colors hover:bg-leaf"
            >
              All list services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
