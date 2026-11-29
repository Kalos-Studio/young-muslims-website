import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ClosingCta } from "@/components/site/closing-cta";
import { StickyHero } from "@/components/site/sticky-hero";
import { TextReveal } from "@/components/site/text-reveal";
import { MaterialIcon } from "@/components/ui/material-icon";
import { StandardButton } from "@/components/ui/standard-button";
import { isBlogPostIndexable } from "@/lib/blog";
import { getBlogContent } from "@/lib/sanity-blog";
import { cn } from "@/lib/utils";

import ctaPhoto from "../../../../design-assets/figma/blog/article/cta-brothers-beach.jpg";
import { ArticleBody, LegacyArticleBody } from "../article-body";
import { BlogCoverImage } from "../blog-cover-image";
import { CategoryTag } from "../category-tag";
import { parseDate, PostCard, readTime } from "../post-card";

type BlogArticleProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: BlogArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const { posts } = await getBlogContent();
  const post = posts.find((item) => item.id === slug);
  if (!post) notFound();
  return {
    title: `${post.title} | The Feed`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.id}` },
    ...(isBlogPostIndexable(post)
      ? {}
      : { robots: { index: false, follow: true } }),
  };
}

/**
 * A Feed article (Figma 705:48, tablet 706:266, mobile 706:585).
 *
 * - The cover, alone, as a short StickyHero (85dvh) with a flat edge
 *   (`wave="flat"`, as the Feed's hero): pinned and dimming as the article
 *   rises over it; the header is transparent over it.
 * - The header block: "The Feed" (StandardButton `outline-ink`, back), the
 *   category tag, the title (Boldonse, 30 / 36 / 40) and the details (the
 *   author on the Slate avatar, the date and the read time; 10px on phones,
 *   12px from tablet), over a 1px rule. Then the body (ArticleBody, the
 *   story pages' text rules). The column is the page's (296 / 640) on phones
 *   and tablet, 972 centred on desktop.
 * - "More from The Feed." (Figma 709:927): the newest other posts as Feed
 *   cards, each wholly a link (a new tab): three on desktop, the newest two
 *   on tablet and phones, as in the frames.
 * - The closing CTA, with the brothers on the beach (Figma 706:243).
 *
 * The page loads without the entry animation (EntryAnimation's
 * `skipsEntry`): The Feed opens it in a new tab.
 */
export default async function BlogArticlePage({ params }: BlogArticleProps) {
  const { slug } = await params;
  const { posts } = await getBlogContent();
  const post = posts.find((item) => item.id === slug);
  if (!post) notFound();
  const read = readTime(post);
  const more = posts
    .filter((item) => item.id !== post.id)
    .sort((first, second) => parseDate(second.date) - parseDate(first.date))
    .slice(0, 3);

  return (
    <main data-blog-page className="w-full">
      <StickyHero
        label="Cover photo"
        wave="flat"
        media={
          <BlogCoverImage
            src={post.heroImage ?? post.image}
            coverImage={post.coverImage}
            wide
            alt={post.imageAlt ?? ""}
            fill
            preload
            // A Sanity cover is cropped to the hero's shape; a local photo
            // (3:2) is not, and on a tall screen fills the hero's height
            // (85% of the viewport) at 1.5 x that width.
            sizes={post.coverImage ? "100vw" : "max(100vw, 128vh)"}
            className="object-cover"
          />
        }
      >
        <article
          aria-labelledby="article-title"
          className="bg-brand-warm-snow text-brand-obsidian"
        >
          <div className="mx-auto max-w-360 px-8 pt-12.75 pb-15 md:px-16 md:pt-13.5 xl:px-20 xl:pt-14.25 xl:pb-20">
            <div className="mx-auto flex flex-col gap-18 xl:max-w-243">
              <header className="flex flex-col items-start gap-14">
                <StandardButton
                  href="/blog"
                  label="The Feed"
                  tone="outline-ink"
                  direction="back"
                  className="w-auto"
                />
                <div className="flex w-full flex-col items-start gap-6">
                  <CategoryTag category={post.category} onLight />
                  <h1
                    id="article-title"
                    className="font-display text-item-display-mobile uppercase md:text-item-display xl:text-tablet-display"
                  >
                    {post.title}
                  </h1>
                  {post.author || post.date || read ? (
                    <ul
                      aria-label="About this article"
                      className="flex flex-wrap items-center gap-x-8 gap-y-2 text-footer-legal font-medium md:text-article-meta"
                    >
                      {post.author ? (
                        <li className="flex items-center gap-2">
                          <span
                            aria-hidden
                            className="grid size-5 shrink-0 place-items-center overflow-clip rounded-pill bg-brothers-slate text-brand-warm-snow md:size-6"
                          >
                            <MaterialIcon name="person" size={18} />
                          </span>
                          {post.author}
                        </li>
                      ) : null}
                      {post.date ? <li>{post.date}</li> : null}
                      {read ? <li>{read}</li> : null}
                    </ul>
                  ) : null}
                  <div aria-hidden className="h-px w-full bg-border" />
                </div>
              </header>
              {post.body ? (
                <ArticleBody body={post.body} />
              ) : (
                <LegacyArticleBody
                  blocks={
                    post.content ?? [{ type: "paragraph", text: post.excerpt }]
                  }
                />
              )}
            </div>
          </div>
        </article>

        {more.length > 0 ? (
          <section
            aria-labelledby="more-from-the-feed"
            className="bg-brand-warm-snow"
          >
            <div className="mx-auto max-w-360 px-8 pt-17.5 pb-20 md:px-16 xl:px-20">
              <TextReveal
                as="h2"
                id="more-from-the-feed"
                className="text-mobile-section font-extrabold text-brand-obsidian md:text-tablet-section xl:text-landing-section"
              >
                More from The Feed.
              </TextReveal>
              <div className="mt-12 grid grid-cols-1 gap-y-10 md:mt-16 md:grid-cols-2 md:gap-x-10 xl:grid-cols-3 xl:gap-x-17">
                {more.map((item, index) => (
                  <div
                    key={item.id}
                    className={cn("min-w-0", index === 2 && "hidden xl:block")}
                  >
                    <PostCard post={item} wholeCard />
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <ClosingCta
          image={ctaPhoto}
          alt="A big group of Young Muslims brothers together on a pebble beach by the water"
          getInvolvedHref="/neighbornets"
          supportHref="/support"
        />
      </StickyHero>
    </main>
  );
}
