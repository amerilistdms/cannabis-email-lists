"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function SplashClient() {
  const router = useRouter();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      router.push("/home");
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <main className="grid min-h-screen place-items-center bg-navy-hero text-frost">
      <div className="animate-splash text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sand">AmeriList</p>
        <p className="font-display mt-3 text-4xl md:text-5xl">Cannabis Email Lists</p>
      </div>
    </main>
  );
}
