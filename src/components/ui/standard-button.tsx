import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { AnimatedArrow } from "./animated-arrow";
import styles from "./standard-button.module.css";

const BASE_CLASSES =
  "ym-cta-trigger relative isolate inline-flex w-full items-center justify-center gap-2.5 px-6 md:w-auto pt-4 pb-4.5 text-nav font-bold outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

/* The same box, for the static (not yet available) look. */
const STATIC_CLASSES =
  "relative isolate inline-flex w-full cursor-default items-center justify-center gap-2.5 px-6 md:w-auto pt-4 pb-4.5 text-nav font-bold";

/*
 * The two tones. Each sets the resting text, the focus ring, and the arrow's
 * square, which matches the fill so it merges into it on hover. The fill
 * colour and the hover text colour are in the CSS module.
 */
const TONES = {
  light: {
    button:
      "text-brand-obsidian focus-visible:ring-brand-royal focus-visible:ring-offset-brand-warm-snow",
    arrow: "bg-brand-royal text-brand-warm-snow",
    module: undefined,
  },
  dark: {
    button:
      "text-brand-warm-snow focus-visible:ring-brand-warm-snow focus-visible:ring-offset-brand-obsidian",
    arrow: "bg-brand-warm-snow text-brand-obsidian",
    module: styles.dark,
  },
  ink: {
    button:
      "text-brand-obsidian focus-visible:ring-brand-obsidian focus-visible:ring-offset-brand-warm-snow",
    arrow: "",
    module: styles.ink,
  },
  outline: {
    button:
      "border border-brand-warm-snow pb-4 text-brand-warm-snow focus-visible:ring-brand-warm-snow focus-visible:ring-offset-brand-obsidian",
    arrow: "",
    module: styles.outline,
  },
  "outline-ink": {
    button:
      "border border-brand-obsidian pb-4 text-brand-obsidian focus-visible:ring-brand-obsidian focus-visible:ring-offset-brand-warm-snow",
    arrow: "",
    module: styles.outlineInk,
  },
} as const;

type StandardButtonProps = Omit<
  ComponentProps<typeof Link>,
  "href" | "children"
> & {
  /** The button's text. */
  label: string;
  href: ComponentProps<typeof Link>["href"];
  /**
   * `light` (the default) for light backgrounds; `dark` for dark ones, such
   * as photos under a dark overlay; `ink` for an Obsidian fill on light
   * backgrounds (the story pages' back button); `outline` for a Warm Snow
   * box over a photo (the Feed hero's "Read article"); `outline-ink` for the
   * same box in Obsidian on a light background (a Feed article's "The
   * Feed" back button, with `direction="back"`).
   */
  tone?: keyof typeof TONES;
  /**
   * `forward` (the default): the label, then the ↗ arrow on its square.
   * `back`: a chevron-left before the label, on no square, rolling out to
   * the left as the label rolls (a link back, such as "All Stories").
   */
  direction?: "forward" | "back";
};

/**
 * The site's standard page button (Figma 545:938 resting, 544:654 hover): a
 * link with its label in Obsidian, an ↗ arrow in a Royal square and a Royal
 * underline. Use it for in-page calls to action everywhere except the header
 * CTAs and the end-of-page CTA sections, which have their own styles.
 *
 * On hover or keyboard focus it plays one orchestrated animation: the
 * underline rises into a full Royal fill as the text turns Warm Snow, while
 * the label rolls and the arrow launches up and to the right (the Donate
 * button's diagonal arrow). The arrow's square is the same Royal as the fill,
 * so it merges into it, as in the hover frame. Under reduced motion it
 * switches straight to the filled state.
 *
 * `tone="dark"` (Figma 246:124) inverts it for dark backgrounds: Warm Snow
 * text and underline, the arrow in Obsidian on a Warm Snow square; on hover a
 * Warm Snow fill rises and the text turns Obsidian. Same mechanics, timing
 * and reduced-motion behaviour.
 *
 * `direction="back"` (with `tone="ink"` on the story pages) is a link back:
 * a chevron-left before the label, Obsidian with an Obsidian underline that
 * rises into an Obsidian fill as the text and chevron turn Warm Snow, the
 * label rolling and the chevron rolling out to the left.
 *
 * `tone="outline"` (the Feed hero, Figma 456:3923) is a Warm Snow box on a
 * photo: Warm Snow text, a 1px Warm Snow border and a → arrow on no square;
 * on hover the Warm Snow fill rises from the foot as the text turns
 * Obsidian, the label rolls and the arrow slides on to the right.
 * `tone="outline-ink"` (a Feed article, Figma 706:226) is that box in
 * Obsidian on Warm Snow: an Obsidian fill rises as the text turns Warm Snow.
 *
 * On mobile it spans its container's width (label and arrow centred), for a
 * bigger tap target and a clean stacked layout; from `md` it sizes to its
 * label. Pass `className` for placement (margins and the like); other link
 * props pass through to the anchor.
 */
export function StandardButton({
  label,
  href,
  tone = "light",
  direction = "forward",
  className,
  ...props
}: StandardButtonProps) {
  const colours = TONES[tone];
  const labelRoll = (
    <span className="ym-cta-roll">
      <span className="ym-cta-roll__text" data-text={label}>
        {label}
      </span>
    </span>
  );
  return (
    <Link
      href={href}
      className={cn(
        BASE_CLASSES,
        colours.button,
        styles.button,
        colours.module,
        className,
      )}
      {...props}
    >
      {direction === "back" ? (
        <>
          <AnimatedArrow
            size={24}
            icon="chevron_left"
            className="ym-cta-arrow--back"
          />
          {labelRoll}
        </>
      ) : (
        <>
          {labelRoll}
          {tone === "outline" ? (
            <AnimatedArrow
              size={18}
              icon="arrow_forward"
              className="ym-cta-arrow--horizontal"
            />
          ) : (
            <span className={colours.arrow}>
              <AnimatedArrow size={16} className="ym-cta-arrow--diagonal" />
            </span>
          )}
        </>
      )}
    </Link>
  );
}

/**
 * The standard button as a form's submit `<button>` (the Contact form's
 * "Submit", Figma 710:1384), in the light tone: the label, then a → arrow
 * on its Royal square, which rolls through on hover or focus (out to the
 * right, in from the left) as the underline rises into the Royal fill and
 * the label rolls; the same mechanics, timing and reduced-motion
 * behaviour as StandardButton. While `disabled` (the form sending) it
 * rests filled, without the pointer.
 */
export function StandardSubmitButton({
  label,
  className,
  ...props
}: Omit<ComponentProps<"button">, "children" | "type"> & { label: string }) {
  const colours = TONES.light;
  return (
    <button
      type="submit"
      className={cn(
        BASE_CLASSES,
        colours.button,
        styles.button,
        "cursor-pointer disabled:cursor-wait",
        className,
      )}
      {...props}
    >
      <span className="ym-cta-roll">
        <span className="ym-cta-roll__text" data-text={label}>
          {label}
        </span>
      </span>
      <span className={colours.arrow}>
        <AnimatedArrow
          size={16}
          icon="arrow_forward"
          className="ym-cta-arrow--horizontal"
        />
      </span>
    </button>
  );
}

/**
 * The standard button's look for something not yet available (the Store
 * page's sisters' store, "Coming soon"): the label and its underline in
 * the tone's colours, at rest, with no arrow (an arrow promises somewhere
 * to go). It is text, not a control: it can't be focused or clicked, and it
 * doesn't fill or roll on hover. `srLabel` gives screen readers the whole
 * statement when the visible label alone needs context.
 */
export function StandardButtonStatic({
  label,
  srLabel,
  tone = "light",
  className,
}: {
  label: string;
  srLabel?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        STATIC_CLASSES,
        tone === "dark" ? "text-brand-warm-snow" : "text-brand-obsidian",
        styles.static,
        tone === "dark" && styles.staticDark,
        className,
      )}
    >
      {srLabel ? (
        <>
          <span className="sr-only">{srLabel}</span>
          <span aria-hidden>{label}</span>
        </>
      ) : (
        label
      )}
    </p>
  );
}
