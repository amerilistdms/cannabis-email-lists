"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type ArrowButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "frost" | "leaf" | "navy" | "outline-dark" | "outline-white" | "light" | "copper" | "ink";
  accent?: "blue" | "green" | "frost";
  className?: string;
};

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", `#${id}`);
  return true;
}

export function ArrowButton({
  href,
  children,
  variant = "navy",
  className = "",
}: ArrowButtonProps) {
  const pathname = usePathname();

  const variants = {
    frost: "bg-frost text-navy-hero hover:bg-white",
    leaf: "bg-leaf text-white hover:bg-[#a8572d]",
    navy: "bg-navy-hero text-frost hover:bg-leaf",
    ink: "bg-navy-hero text-frost hover:bg-leaf",
    copper: "bg-leaf text-white hover:bg-[#a8572d]",
    light: "bg-frost text-navy-hero hover:bg-white",
    "outline-dark": "border border-navy/20 bg-transparent text-foreground hover:border-navy/50",
    "outline-white": "border border-frost/35 bg-transparent text-frost hover:border-frost/70",
  };

  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex + 1) : "";
  const path = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const isSamePageHash = Boolean(hash) && (!path || path === pathname);

  return (
    <Link
      href={href}
      onClick={(event) => {
        if (!isSamePageHash) return;
        event.preventDefault();
        scrollToHash(hash);
      }}
      className={`inline-flex w-fit max-w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold tracking-[-0.01em] transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
