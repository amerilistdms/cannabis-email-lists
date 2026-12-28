export const siteConfig = {
  name: "Cannabis Email Lists",
  shortName: "Cannabis Email Lists",
  tagline: "Opt-in email lists and audience data for cannabis marketers",
  description:
    "Cannabis Email Lists helps dispensaries, brands, and agencies reach adult cannabis and CBD consumers with opt-in email files, mailing lists, and matched audiences from AmeriList.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.cannabisemaillists.com").replace(
    /\/$/,
    ""
  ),
  ogImage: "/og-default.jpg",
  locale: "en_US",
  twitterHandle: "@AmeriList",
  email: "info@amerilist.com",
  phone: "+18004572899",
  phoneDisplay: "1-800-457-2899",
  parentBrand: "AmeriList",
} as const;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}
