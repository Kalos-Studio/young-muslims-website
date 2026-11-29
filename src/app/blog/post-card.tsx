import Link from "next/link";

import { MaterialIcon } from "@/components/ui/material-icon";
import type { BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

import { BlogCoverImage } from "./blog-cover-image";
import { CategoryTag } from "./category-tag";

/*
 * The card image's `sizes`. A Sanity cover is cropped to the frame's own
 * shape (BlogCoverImage), so the frame's width is what it needs. A local
 * image is not cropped, and object-cover scales it to fill the 378px-tall
 * frame: a 3:2 photo then needs 1.5 x 378 (567px) of width, wider than the
 * card, or it is drawn upscaled (soft at DPR 2 and 3).
 */
const CARD_SIZES = "(width >= 80rem) 382px, (width >= 48rem) 50vw, 100vw";
const CARD_COVER_SIZES =
  "(width >= 80rem) 567px, (width >= 48rem) max(50vw, 567px), max(100vw, 567px)";

export function parseDate(date?: string) {
  return date ? new Date(date).getTime() : 0;
}

/*
 * A post's read time: its own (the older posts carry one), else counted
 * from a CMS post's body at 200 words a minute.
 */
export function readTime(post: BlogPost) {
  if (post.read) return post.read;
  if (!post.body) return undefined;
  let words = 0;
  for (const block of post.body) {
    if (block._type !== "block" || !Array.isArray(block.children)) continue;
    for (const child of block.children as { text?: unknown }[])
      if (typeof child.text === "string")
        words += child.text.split(/\s+/).filter(Boolean).length;
  }
  return words ? `${Math.max(1, Math.round(words / 200))} min read` : undefined;
}

/**
 * A Feed card (Figma 463:13): the cover (378 tall) with the category tag,
 * then the date and read time (Jade), the title, the summary (Caption) and
 * the author. The cover and the title open the post in a new tab (with
 * `wholeCard`, the whole card).
 */
export function PostCard({
  post,
  wholeCard = false,
}: {
  post: BlogPost;
  /**
   * Make the whole card one link (the article page's "More from The
   * Feed."): the title's link stretches over the card, and the cover zooms
   * on hovering anywhere on it.
   */
  wholeCard?: boolean;
}) {
  const read = readTime(post);
  return (
    <article
      id={`post-${post.id}`}
      className={cn(
        "flex min-w-0 flex-col gap-6",
        wholeCard && "group relative",
      )}
    >
      {wholeCard ? (
        <div className="relative h-94.5 overflow-hidden bg-muted">
          <BlogCoverImage
            src={post.image}
            coverImage={post.coverImage}
            alt=""
            fill
            sizes={post.coverImage ? CARD_SIZES : CARD_COVER_SIZES}
            className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
          />
          <CategoryTag
            category={post.category}
            className="absolute top-5 left-5"
          />
        </div>
      ) : (
        <Link
          href={`/blog/${post.id}`}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden
          className="group relative block h-94.5 overflow-hidden bg-muted"
        >
          <BlogCoverImage
            src={post.image}
            coverImage={post.coverImage}
            alt=""
            fill
            sizes={post.coverImage ? CARD_SIZES : CARD_COVER_SIZES}
            className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
          />
          <CategoryTag
            category={post.category}
            className="absolute top-5 left-5"
          />
        </Link>
      )}
      <div className="flex flex-col">
        {post.date || read ? (
          <p className="flex items-center gap-1 text-article-meta font-medium text-brand-jade">
            {post.date ? <span>{post.date}</span> : null}
            {post.date && read ? (
              <span aria-hidden className="w-4.5 text-center">
                •
              </span>
            ) : null}
            {read ? <span>{read}</span> : null}
          </p>
        ) : null}
        <h3 className="mt-3 text-article-title font-semibold text-brand-obsidian">
          <Link
            href={`/blog/${post.id}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${post.title} (opens in a new tab)`}
            className={cn(
              "transition-colors outline-none hover:text-brand-royal focus-visible:text-brand-royal focus-visible:underline motion-reduce:transition-none",
              wholeCard &&
                "group-hover:text-brand-royal after:absolute after:inset-0",
            )}
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-nav font-medium text-caption">{post.excerpt}</p>
        {post.author ? (
          <p className="mt-4 flex items-center gap-2 text-article-meta font-semibold text-brand-obsidian">
            <span
              aria-hidden
              className="grid size-6 shrink-0 place-items-center rounded-pill bg-brothers-slate text-brand-warm-snow"
            >
              <MaterialIcon name="person" size={18} />
            </span>
            {post.author}
          </p>
        ) : null}
      </div>
    </article>
  );
}
