import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";

import type { ArticleBlock } from "@/lib/blog";

/*
 * A Feed article's text, on the story pages' body rules (Figma 705:93 /
 * 706:539 / 706:860): Figtree Medium Obsidian, `text-body`, then
 * `text-article-title` from `md` and `text-landing-copy` from `xl` (16 / 18
 * / 20), its blocks 20 / 22 / 24 apart. Headings are bold paragraph
 * headers at the same size, set off by a little more space above; a quote
 * is the story pages' pull-quote, bold and a step larger, here on a Landing
 * Cyan rule; lists keep the text's size and spacing.
 */
const BODY =
  "flex flex-col gap-5 text-body font-medium text-brand-obsidian md:gap-5.5 md:text-article-title xl:gap-6 xl:text-landing-copy";
const HEADING = "mt-4 font-bold";
const QUOTE =
  "border-l-4 border-landing-cyan pl-5 text-article-title font-bold md:text-landing-copy xl:text-mobile-display";
const LIST = "flex flex-col gap-2 pl-6";

/** A block with no text (only empty or whitespace spans). */
function isBlank(block: PortableTextBlock) {
  return (block.children ?? []).every(
    (child) =>
      typeof (child as { text?: unknown }).text !== "string" ||
      !(child as { text: string }).text.trim(),
  );
}

const components: PortableTextComponents = {
  block: {
    // An empty paragraph (a blank line typed in the editor) is dropped:
    // the blocks' own spacing already separates them.
    normal: ({ children, value }) =>
      isBlank(value) ? null : <p>{children}</p>,
    h2: ({ children }) => <h2 className={HEADING}>{children}</h2>,
    h3: ({ children }) => <h3 className={HEADING}>{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className={QUOTE}>{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className={`${LIST} list-disc`}>{children}</ul>
    ),
    number: ({ children }) => (
      <ol className={`${LIST} list-decimal`}>{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      if (!/^(https?:\/\/|mailto:)/i.test(href)) return <>{children}</>;
      const external = /^https?:\/\//i.test(href);
      return (
        <a
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : null)}
          className="underline underline-offset-4 transition-colors outline-none hover:text-brand-royal focus-visible:text-brand-royal motion-reduce:transition-none"
        >
          {children}
        </a>
      );
    },
  },
};

/** A CMS article's body (Sanity rich text). */
export function ArticleBody({ body }: { body: PortableTextBlock[] }) {
  return (
    <div className={BODY}>
      <PortableText value={body} components={components} />
    </div>
  );
}

/** An older post's body (`src/lib/blog.ts` blocks), on the same rules. */
export function LegacyArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className={BODY}>
      {blocks.map((block, index) => {
        if (block.type === "heading")
          return (
            <h2 key={index} className={HEADING}>
              {block.text}
            </h2>
          );
        if (block.type === "list")
          return (
            <ul key={index} className={`${LIST} list-disc`}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          );
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}
