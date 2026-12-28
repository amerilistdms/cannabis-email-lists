import Link from "next/link";

const steps = [
  {
    id: "01",
    title: "Name the audience",
    body: "Cannabis users, CBD buyers, medical patients, or dispensary shoppers. The count starts from who you actually need to reach.",
  },
  {
    id: "02",
    title: "Pick the market",
    body: "State, city, ZIP Code, or a dispensary trade area. Geography changes the number as much as the segment.",
  },
  {
    id: "03",
    title: "Choose the channel",
    body: "Email first, then mail, phone, or digital, wherever those adult consumers respond best.",
  },
  {
    id: "04",
    title: "Run the outreach",
    body: "AmeriList supports the campaign, not just the file delivery.",
  },
];

export function Solutions() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div data-reveal className="mx-auto grid w-full max-w-[1120px] gap-12 px-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16 md:px-10">
        <div>
          <p data-reveal-child className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
            Four decisions before a send
          </p>
          <h2
            data-reveal-child
            className="max-w-[420px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[40px]"
          >
            How a cannabis email program gets started.
          </h2>
          <Link
            data-reveal-child
            href="/contact#contact-form"
            className="mt-8 inline-flex rounded-full bg-navy-hero px-5 py-3 text-sm font-semibold text-frost transition-colors hover:bg-leaf"
          >
            Request free counts
          </Link>
        </div>

        <ol className="space-y-0">
          {steps.map((step) => (
            <li
              key={step.id}
              data-reveal-child
              className="grid gap-3 border-t border-navy/10 py-6 transition-colors duration-200 hover:bg-mist/70 sm:grid-cols-[64px_1fr] sm:gap-6 sm:px-3"
            >
              <p className="text-sm font-semibold tracking-[0.16em] text-leaf">{step.id}</p>
              <div>
                <h3 className="mb-2 text-lg font-semibold tracking-[-0.02em]">{step.title}</h3>
                <p className="text-sm leading-6 text-foreground/70">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
