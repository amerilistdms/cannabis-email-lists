import type { Metadata } from "next";
import { SplashClient } from "@/components/SplashClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Cannabis Email Lists",
    description:
      "Opt-in cannabis email lists, mailing lists, and audience targeting from AmeriList for dispensaries, brands, and agencies.",
    path: "/home",
    noIndex: true,
  }),
  title: {
    absolute: "Cannabis Email Lists | AmeriList",
  },
};

export default function SplashPage() {
  return <SplashClient />;
}
