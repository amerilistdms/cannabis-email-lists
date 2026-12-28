import Image from "next/image";
import Link from "next/link";

const lists = [
  "Cannabis users",
  "CBD buyers",
  "Medical patients",
  "Dispensary shoppers",
  "Industry professionals",
];

const services = [
  "Email lists",
  "Mailing lists",
  "Audience modeling",
  "Data enhancement",
  "Custom audiences",
];

const company = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Journal" },
];

export function Footer() {
  return (
    <footer className="border-t border-frost/10 bg-navy-hero text-frost">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-12 px-5 py-12 md:px-10 md:pt-14 md:pb-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:gap-16">
          <div className="max-w-[300px]">
            <Image
              src="/images/logo nav white.svg"
              alt="AmeriList Cannabis Email Lists"
              width={168}
              height={35}
              className="h-8 w-auto"
            />
            <p className="mt-5 text-sm leading-6 text-frost/75">
              Opt-in email files and matching audience data for dispensaries, brands, and agencies
              that need to reach adult cannabis and CBD consumers.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 md:gap-16">
            <div>
              <p className="mb-2 text-sm font-bold">Lists</p>
              <ul className="space-y-2 text-sm text-frost/80">
                {lists.map((item) => (
                  <li key={item}>
                    <Link href="/list-options" className="hover:text-frost">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold">Services</p>
              <ul className="space-y-2 text-sm text-frost/80">
                {services.map((item) => (
                  <li key={item}>
                    <Link href="/services" className="hover:text-frost">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold">Company</p>
              <ul className="space-y-2 text-sm text-frost/80">
                {company.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-frost">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-frost/12 pt-6 text-sm text-frost/70 sm:flex-row sm:items-center sm:justify-between">
          <p>A division of AmeriList. Audience data since 2002.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-frost">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-frost">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-frost">
              Cookies
            </Link>
          </div>
        </div>
        <p className="text-sm text-frost/50">© 2026 Cannabis Email Lists</p>
      </div>
    </footer>
  );
}
