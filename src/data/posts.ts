export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "lead"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string }
  | { type: "image"; src: string; alt: string };

export type Post = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  seoDescription?: string;
  image: string;
  content: ContentBlock[];
};

export const posts: Post[] = [
  {
    slug: "how-to-use-a-cannabis-email-list",
    category: "Cannabis Email Marketing",
    title: "How to Use a Cannabis Email List When Ads Are Restricted",
    image: "/images/blog/article-hero.jpg",
    excerpt:
      "Most cannabis and CBD brands cannot rely on social and search ads the way other retailers can. A targeted, opt-in email list is often the first channel that still reaches adult consumers directly.",
    seoDescription:
      "How dispensaries and CBD brands use opt-in cannabis email lists to reach adult consumers when ad platforms restrict the category.",
    content: [
      {
        type: "heading",
        text: "Why email still matters in this category",
      },
      {
        type: "paragraph",
        text: "Search and social platforms continue to limit cannabis advertising. Even when a campaign is approved, targeting is narrow and the cost of a click keeps rising. Email gives a dispensary or brand a direct line to adults who already showed interest in the category.",
      },
      {
        type: "paragraph",
        text: "That only works if the file is built for this audience. A general consumer list will fill an inbox with people who will never open a dispensary offer. A [cannabis email list](/services) starts from interest, purchase signals, geography, and adult age.",
      },
      {
        type: "heading",
        text: "Who a cannabis email list can reach",
      },
      {
        type: "lead",
        text: "The useful segments are the ones that match the offer:",
      },
      {
        type: "list",
        items: [
          "Cannabis users: adults with lifestyle and behavioral indicators tied to cannabis.",
          "CBD buyers: shoppers of oils, gummies, topicals, and related wellness products.",
          "Dispensary shoppers: consumers associated with retail visits, delivery, and local store traffic.",
          "Medical marijuana patients: audiences for clinics, care services, and medical-focused brands.",
          "Industry professionals: people who work in cultivation, retail, and related businesses.",
        ],
      },
      {
        type: "heading",
        text: "Opt-in records protect the send",
      },
      {
        type: "paragraph",
        text: "Not every email file is equal. Permission-based records come from people who agreed to receive offers. That improves deliverability and keeps more of the campaign in the inbox instead of spam.",
      },
      {
        type: "callout",
        text: "Cannabis senders already start from a harder position with filters. A poorly sourced list makes that worse. Ask where the records came from before you buy.",
      },
      {
        type: "heading",
        text: "A practical first campaign",
      },
      {
        type: "lead",
        text: "Keep the first send narrow.",
      },
      {
        type: "paragraph",
        text: "A state or trade-area file of dispensary shoppers will usually outperform a national blast. Lead with a clear offer, keep creative adult-focused, and include a working unsubscribe.",
      },
      {
        type: "lead",
        text: "Then add a second channel.",
      },
      {
        type: "paragraph",
        text: "Pair the email with [direct mail](/blog/cannabis-mailing-lists-for-local-markets) in the same ZIP Codes. The postcard introduces the brand. The email follows while the offer is still on the counter.",
      },
      {
        type: "image",
        src: "/images/blog/article-hero3.jpg",
        alt: "Laptop showing campaign analytics after an email send",
      },
      {
        type: "heading",
        text: "Start with counts, not a guess",
      },
      {
        type: "paragraph",
        text: "Cannabis Email Lists is a division of [AmeriList](/about). Tell us the audience and the market, and we will come back with free counts and a recommendation for email, mail, or both.",
      },
      {
        type: "paragraph",
        text: "[Request your free counts](/contact#contact-form) to see how many adult cannabis consumers you can reach.",
      },
    ],
  },
  {
    slug: "cannabis-mailing-lists-for-local-markets",
    category: "Cannabis Direct Mail",
    title: "Cannabis Mailing Lists for Local Dispensary and CBD Markets",
    image: "/images/blog/direct-mail-hero.jpg",
    excerpt:
      "A new store, a delivery zone, or a CBD launch still needs local households. Targeted mailing lists let marketers reach adult consumers at home when digital ads are limited.",
    seoDescription:
      "How cannabis mailing lists and geographic targeting help dispensaries and CBD brands reach local adult households.",
    content: [
      {
        type: "heading",
        text: "Mail still works where ads stall",
      },
      {
        type: "paragraph",
        text: "Paid search and social networks still restrict cannabis promotions. A well-timed postcard or menu stays in the home, which is useful for dispensaries, delivery services, and CBD brands that need local traffic.",
      },
      {
        type: "paragraph",
        text: "The mistake is mailing an entire ZIP Code. Broad saturation wastes print and postage on households with no interest in the category. Stronger campaigns combine [geographic cannabis markets](/list-options) with consumer interest and purchase indicators.",
      },
      {
        type: "heading",
        text: "What to narrow before you print",
      },
      {
        type: "lead",
        text: "A targeted marijuana mailing list can be cut by:",
      },
      {
        type: "list",
        items: [
          "Dispensary trade areas: households within a 3-, 5-, or 10-mile radius of the store or delivery zone.",
          "State, county, city, and ZIP Code: every drop should follow legal markets and local rules.",
          "Dispensary shoppers: consumers associated with retail visits and repeat local engagement.",
          "CBD and wellness buyers: households already purchasing tinctures, topicals, and supplements.",
          "Medical marijuana patients: audiences for clinics and medical-focused brands.",
        ],
      },
      {
        type: "heading",
        text: "Postage makes accuracy expensive",
      },
      {
        type: "paragraph",
        text: "Every undeliverable piece costs print, postage, and a missed customer. Verified, deduplicated postal records protect the budget before a postcard goes to press. [Data enhancement and modeling](/services) can then expand from your best customers into nearby households with similar signals.",
      },
      {
        type: "callout",
        text: "Test a small drop in the core trade area before you scale. Measure redemptions, then roll the winner into neighboring ZIP Codes.",
      },
      {
        type: "heading",
        text: "Pair mail with email",
      },
      {
        type: "paragraph",
        text: "Direct mail performs on its own. Response usually climbs when the same offer also goes to an [opt-in cannabis email list](/blog/how-to-use-a-cannabis-email-list) in that market. The household sees the brand twice in the same window.",
      },
      {
        type: "image",
        src: "/images/blog/article-hero2.jpg",
        alt: "Team reviewing a local direct mail and email campaign",
      },
      {
        type: "heading",
        text: "Keep the creative adult-focused",
      },
      {
        type: "paragraph",
        text: "Follow state rules on disclaimers, license numbers, and age-gating. Use a QR code, promo code, or dedicated landing page so each drop can be measured.",
      },
      {
        type: "heading",
        text: "Get counts for your local market",
      },
      {
        type: "paragraph",
        text: "As a division of [AmeriList](/about), Cannabis Email Lists can size a local dispensary mailing list, a CBD buyer file, or a coordinated mail-and-email campaign. [Request free counts](/contact#contact-form) for the markets you serve.",
      },
    ],
  },
  {
    slug: "where-cannabis-consumer-data-comes-from",
    category: "Cannabis Audience Data",
    title: "Where Cannabis Consumer Data Comes From",
    image: "/images/custom/blog-hero.jpg",
    excerpt:
      "Before you buy a cannabis email list, ask how the records were compiled. In a state-regulated category, the source of the file shapes response, deliverability, and compliance.",
    seoDescription:
      "How cannabis consumer email and mailing lists are compiled, what to ask a provider, and why source quality matters.",
    content: [
      {
        type: "heading",
        text: "The first question is the source",
      },
      {
        type: "paragraph",
        text: "If you are buying a cannabis email list, ask where the records came from. Many providers answer that vaguely. In this category the answer affects response rates, inbox placement, and whether the file is even usable.",
      },
      {
        type: "paragraph",
        text: "Cannabis is state-regulated, so a national consumer database built for retail or insurance does not map cleanly onto legal status, age rules, and advertising limits that change at every state line.",
      },
      {
        type: "heading",
        text: "Consumer signals, not a single master file",
      },
      {
        type: "paragraph",
        text: "Consumer cannabis data is usually assembled from several kinds of signals: survey and questionnaire responses, purchase-behavior modeling, lifestyle and interest indicators, and loyalty data where it has been licensed for marketing use.",
      },
      {
        type: "lead",
        text: "Two points matter before you send:",
      },
      {
        type: "list",
        items: [
          "Some cannabis affinity is inferred rather than confirmed. Ask how the flag was determined.",
          "Marketing to consumers is tighter than B2B outreach, with age rules and state advertising limits that vary widely.",
        ],
      },
      {
        type: "callout",
        text: "A provider who cannot explain the source is selling a guess. Ask for the mix of sources, the refresh cycle, and the suppression applied before delivery.",
      },
      {
        type: "heading",
        text: "Business data is a separate file",
      },
      {
        type: "paragraph",
        text: "Reaching dispensaries, cultivators, and manufacturers is a different job. State license registries, corporate filings, trade events, and industry publications can support a B2B list. Those sources identify businesses. They rarely produce a clean consumer email file on their own.",
      },
      {
        type: "image",
        src: "/images/blog/article-mid.jpg",
        alt: "Hands working on a laptop with audience data on screen",
      },
      {
        type: "heading",
        text: "What happens after compilation",
      },
      {
        type: "paragraph",
        text: "Raw records are not a campaign-ready list. Deduplication, email verification, postal hygiene, and suppression of opt-outs are what turn a compiled file into something you can send.",
      },
      {
        type: "lead",
        text: "Before you buy, ask:",
      },
      {
        type: "list",
        items: [
          "Which sources make up this file, and in what proportion?",
          "Are email addresses verified, and by what method?",
          "How often is the file refreshed?",
          "What suppression is applied?",
          "Can the count be cut by state, ZIP Code, and audience type?",
        ],
      },
      {
        type: "heading",
        text: "Why source quality matters more here",
      },
      {
        type: "paragraph",
        text: "In most categories, weak data costs response rate. In cannabis it can also cost sender reputation, because filters already treat the category with caution. A poorly compiled list makes that harder, not easier.",
      },
      {
        type: "paragraph",
        text: "Cannabis Email Lists helps marketers size adult consumer audiences for email, mail, and related channels. [Contact the team](/contact#contact-form) for counts in your market.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
