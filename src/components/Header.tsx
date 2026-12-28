"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";

const links = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/list-options", label: "Lists" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

type HeaderProps = {
  overDark?: boolean;
};

function isActive(pathname: string, href: string) {
  return (
    pathname === href ||
    (href === "/home" && pathname === "/") ||
    (href !== "/home" && pathname.startsWith(`${href}/`))
  );
}

function scrollTopIfCurrent(pathname: string, href: string, e: MouseEvent) {
  if (!isActive(pathname, href)) return;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function Header({ overDark = true }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onDark = overDark && !scrolled;
  const docked = scrolled || !overDark;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-colors duration-300 ${
          !docked ? "bg-transparent" : onDark ? "nav-dock-dark" : "nav-dock-light"
        }`}
      >
        <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between gap-3 px-5 md:h-16 md:px-10">
          <Link
            href="/home"
            className="flex min-w-0 shrink items-center gap-3"
            onClick={(e) => {
              setOpen(false);
              if (pathname === "/home" || pathname === "/") {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
          >
            <Image
              src={onDark ? "/images/logo nav white.svg" : "/images/logo nav colored.svg"}
              alt="AmeriList"
              width={141}
              height={29}
              loading="eager"
              className="h-[22px] w-auto sm:h-[26px]"
            />
            <span
              className={`hidden border-l pl-3 text-[11px] font-semibold uppercase tracking-[0.16em] sm:block ${
                onDark ? "border-frost/20 text-frost/70" : "border-navy/15 text-navy/55"
              }`}
            >
              Cannabis Email Lists
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollTopIfCurrent(pathname, link.href, e)}
                  className={`text-[13px] tracking-[-0.01em] transition-colors ${
                    active
                      ? onDark
                        ? "font-semibold text-sand"
                        : "font-semibold text-leaf"
                      : onDark
                        ? "text-frost/70 hover:text-frost"
                        : "text-foreground/65 hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact#contact-form"
              onClick={() => setOpen(false)}
              className={`hidden rounded-full px-3.5 py-2 text-[13px] font-semibold sm:inline-flex ${
                onDark ? "bg-frost text-navy-hero hover:bg-white" : "bg-navy-hero text-frost hover:bg-leaf"
              }`}
            >
              Get counts
            </Link>

            <button
              type="button"
              className={`relative grid size-10 shrink-0 place-items-center lg:hidden ${onDark ? "text-frost" : "text-foreground"}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <div className="relative h-3.5 w-5">
                <span
                  className={`absolute left-0 h-[2px] w-full rounded-full transition-transform duration-200 ${
                    onDark ? "bg-frost" : "bg-foreground"
                  } ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 top-1.5 h-[2px] w-full rounded-full transition-opacity duration-200 ${
                    onDark ? "bg-frost" : "bg-foreground"
                  } ${open ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute left-0 h-[2px] rounded-full transition-transform duration-200 ${
                    onDark ? "bg-frost" : "bg-foreground"
                  } ${open ? "top-1.5 w-full -rotate-45" : "top-3 w-3.5"}`}
                />
              </div>
            </button>
          </div>
        </div>

        {open && (
          <div className={`border-t px-5 py-3 lg:hidden ${onDark ? "border-frost/10 bg-navy-hero" : "border-navy/10 bg-frost"}`}>
            <nav className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 pb-2">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setOpen(false);
                    scrollTopIfCurrent(pathname, link.href, e);
                  }}
                  className={`py-2.5 text-sm ${
                    isActive(pathname, link.href)
                      ? onDark
                        ? "font-semibold text-sand"
                        : "font-semibold text-leaf"
                      : onDark
                        ? "text-frost/75"
                        : "text-foreground/75"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact#contact-form"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-fit rounded-full bg-leaf px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get counts
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
