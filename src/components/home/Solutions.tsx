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
    <section className="bg-navy-hero py-20 text-frost md:py-28">
      <div data-reveal className="mx-auto w-full max-w-[1120px] px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal-child className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
              Four decisions before a send
            </p>
            <h2
              data-reveal-child
              className="max-w-[520px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[40px]"
            >
              How a cannabis email program gets started.
            </h2>
          </div>
          <Link
            data-reveal-child
            href="/contact#contact-form"
            className="inline-flex rounded-full bg-leaf px-5 py-3 text-sm font-semibold text-frost transition-colors hover:bg-[#a8572d]"
          >
            Request free counts
          </Link>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.id}
              data-reveal-child
              className="rounded-[8px] border border-frost/10 bg-frost/5 p-6 transition-colors duration-200 hover:border-leaf/50 hover:bg-frost/10"
            >
              <p className="text-sm font-semibold tracking-[0.16em] text-sand">{step.id}</p>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-frost/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
