import type { BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

/*
 * Each category's accent: a small square before the label (the hero's
 * square indicators in miniature), so Articles, Resources and Toolkits read
 * apart at a glance while the tag keeps Figma's one style. Bright brand
 * colours, so each holds on the blurred Obsidian over any photo.
 */
const ACCENTS: Record<BlogPost["category"], string> = {
  Article: "bg-landing-cyan",
  Resource: "bg-sisters-buttercup",
  Toolkit: "bg-brothers-sky",
};

/**
 * A Feed post's category tag (Figma 463:53 / 465:292): Figtree SemiBold
 * 12px, white, on Obsidian at 24% with a 12px backdrop blur, 6 x 4 padding,
 * keyed on the post's category. Place it with `className`.
 *
 * `onLight`: on Warm Snow (a Feed article's header block) Figma's 24% leaves
 * the white text at about 1.7:1, so the pill is Obsidian at 64% there
 * (about 5.5:1, past AA), the same blurred pill and accent; over a photo it
 * keeps Figma's 24%.
 */
export function CategoryTag({
  category,
  onLight = false,
  className,
}: {
  category: BlogPost["category"];
  onLight?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-1.5 py-1 text-article-meta font-semibold text-brand-pure-white backdrop-blur-md",
        onLight ? "bg-brand-obsidian/64" : "bg-brand-obsidian/24",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("size-1.5 shrink-0", ACCENTS[category])}
      />
      {category}
    </span>
  );
}
