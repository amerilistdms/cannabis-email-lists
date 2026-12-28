"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { posts, type Post } from "@/data/posts";

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesQuery(post: Post, query: string) {
  const tokens = normalize(query).split(" ").filter(Boolean);
  if (!tokens.length) return true;

  const haystack = normalize(
    [post.title, post.category, post.excerpt, post.slug.replaceAll("-", " ")].join(" ")
  );

  return tokens.every((token) => haystack.includes(token));
}

export function BlogIndex() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const filtered = useMemo(
    () => posts.filter((post) => matchesQuery(post, deferredQuery)),
    [deferredQuery]
  );
  const hasQuery = query.trim().length > 0;

  return (
    <section className="bg-background pt-20">
      <div className="mx-auto w-full max-w-[1120px] px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
        <div data-hero className="mb-12 grid gap-8 border-b border-navy/10 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,380px)] md:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf">
              Journal
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[52px]">
              Notes on cannabis lists.
            </h1>
            <p className="mt-4 max-w-[520px] text-base leading-7 text-foreground/70">
              Practical notes on email lists, mailing lists, and audience data for adult cannabis
              and CBD campaigns.
            </p>
          </div>

          <label className="flex w-full items-center gap-3 rounded-md border border-navy/15 bg-mist/50 px-4 py-3">
            <span className="sr-only">Search articles</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-foreground/40"
            />
            {hasQuery ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-sm font-semibold text-leaf"
                aria-label="Clear search"
              >
                Clear
              </button>
            ) : null}
          </label>
        </div>

        {filtered.length > 0 ? (
          <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-3">
            {filtered.map((post) => (
              <article key={post.slug} className="flex flex-col gap-5">
                <Link href={`/blog/${post.slug}`} className="group relative block h-[220px] w-full overflow-hidden rounded-[22px]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 360px"
                    quality={90}
                  />
                </Link>
                <div className="flex flex-col gap-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-leaf">
                    {post.category}
                  </p>
                  <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em]">
                    <Link href={`/blog/${post.slug}`} className="hover:text-leaf">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="line-clamp-4 text-[15px] leading-7 text-foreground/70">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex w-full max-w-[420px] flex-col items-start gap-4 py-16">
            <p className="text-base text-foreground">No stories match “{query.trim()}”.</p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-sm text-leaf underline-offset-2 hover:underline"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
