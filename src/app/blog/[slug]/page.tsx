import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollEffects } from "@/components/ScrollEffects";
import { getPost, posts, type ContentBlock, type Post } from "@/data/posts";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return createPageMetadata({
      title: "Blog",
      description: siteConfig.description,
      path: "/blog",
    });
  }

  const meta = createPageMetadata({
    title: post.title,
    description: post.seoDescription ?? post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });

  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      authors: [siteConfig.parentBrand],
    },
  };
}

function renderInlineLinks(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return (
      <Link
        key={`${href}-${i}`}
        href={href}
        className="font-medium text-leaf underline decoration-leaf/40 underline-offset-2 transition-colors hover:text-navy-hero hover:decoration-navy-hero"
      >
        {label}
      </Link>
    );
  });
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">{block.text}</h2>;
    case "paragraph":
      return <p className="text-base leading-7 text-foreground/80">{renderInlineLinks(block.text)}</p>;
    case "lead":
      return <p className="text-base font-semibold leading-7 text-foreground">{block.text}</p>;
    case "list":
      return (
        <ul className="list-disc space-y-1 pl-6 text-base leading-7 text-foreground/80">
          {block.items.map((item) => (
            <li key={item}>{renderInlineLinks(item)}</li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <p className="border-l-2 border-leaf pl-4 font-display text-lg italic leading-7 text-navy">
          {block.text}
        </p>
      );
    case "image":
      return (
        <div className="relative h-[240px] w-full overflow-hidden rounded-[22px] md:h-[368px]">
          <Image
            src={block.src}
            alt={block.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 594px"
            quality={90}
          />
        </div>
      );
    default:
      return null;
  }
}

function SidebarCard({ post }: { post: Post }) {
  return (
    <article className="flex w-full flex-col gap-4">
      <Link href={`/blog/${post.slug}`} className="relative block h-[180px] w-full overflow-hidden rounded-[18px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          sizes="320px"
        />
      </Link>
      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf">{post.category}</p>
        <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em]">
          <Link href={`/blog/${post.slug}`} className="hover:text-leaf">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-sm leading-6 text-foreground/70">{post.excerpt}</p>
      </div>
    </article>
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== post.slug);
  const heroImage = post.image;

  return (
    <main className="flex-1">
      <ScrollEffects>
        <Header overDark={false} />
        <section className="bg-background pt-20">
          <div
            className={`mx-auto grid w-full max-w-[1120px] gap-12 px-5 py-12 md:px-10 md:py-16 ${
              related.length > 0
                ? "lg:grid-cols-[minmax(0,680px)_300px] lg:justify-between lg:gap-12"
                : "lg:max-w-[680px]"
            }`}
          >
            <article data-hero className="min-w-0 lg:col-span-1">
              <div className="mb-6 flex flex-col gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf">
                  {post.category}
                </p>
                <h1 className="text-[32px] font-semibold leading-tight tracking-[-0.03em] md:text-[42px]">
                  {post.title}
                </h1>
              </div>
              <p className="mb-10 text-base leading-7 text-foreground/75">{post.excerpt}</p>

              <div className="relative mb-14 h-[240px] w-full overflow-hidden rounded-[22px] md:h-[368px]">
                <Image
                  src={heroImage}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 680px"
                  quality={90}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              <div data-reveal className="flex flex-col gap-4">
                {post.content.map((block, index) => (
                  <div
                    key={`${block.type}-${index}`}
                    data-reveal-child
                    className={
                      block.type === "heading" || block.type === "image"
                        ? index === 0
                          ? undefined
                          : "mt-8"
                        : undefined
                    }
                  >
                    <Block block={block} />
                  </div>
                ))}
              </div>

              <p data-reveal className="mt-14">
                <Link href="/blog" className="text-sm font-semibold text-leaf hover:underline">
                  ← Back to journal
                </Link>
              </p>
            </article>

            {related.length > 0 && (
              <aside data-reveal className="min-w-0 lg:pt-8">
                <h2 data-reveal-child className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-foreground/45">
                  More notes
                </h2>
                <div className="flex flex-col gap-10">
                  {related.map((item) => (
                    <div key={item.slug} data-reveal-child>
                      <SidebarCard post={item} />
                    </div>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </section>
        <div data-reveal>
          <Footer />
        </div>
      </ScrollEffects>
    </main>
  );
}
