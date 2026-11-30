import type { ReactNode } from "react";

import { ScrollDrift } from "@/components/site/scroll-drift";
import { TextReveal } from "@/components/site/text-reveal";
import { StandardButton } from "@/components/ui/standard-button";
import { cn } from "@/lib/utils";

import styles from "./find-your-way-section.module.css";

/*
 * The pale background shape (Figma 711:1470; the About FAQ's shape at
 * 1.875x). Figma fills it #F9F3ED, which has no token: Landing Pale, as
 * the FAQ's.
 */
const SHAPE =
  "M732.165 2161.22C886.481 2152.13 1041.25 2183.48 1179.68 2252.41C1534.61 2429.18 1958.37 2355.26 2224.64 1985.35C2322.07 1850.08 2454 1746.31 2608.01 1683C3282.01 1405.79 3102.88 191.528 1980.76 220.309C1829.17 224.247 1681.36 189.558 1547.01 119.272C152.118 -609.648 -682.398 2244.08 732.165 2161.22Z";

const CARD_TITLE =
  "text-lead font-bold md:text-card-title xl:text-mobile-display";
const CARD_COPY = "text-body font-medium md:text-article-title";

/** A way in (Figma 711:1473 / 711:1474): white or Obsidian, morphing. */
function WayCard({
  tone,
  title,
  children,
  action,
}: {
  tone: "light" | "dark";
  title: string;
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <article
      className={cn(
        "flex flex-col items-start gap-8 p-8 md:p-12",
        styles.card,
        tone === "light"
          ? cn(styles.light, "text-brand-obsidian")
          : cn(styles.dark, "text-brand-warm-snow"),
      )}
    >
      <h3 className={CARD_TITLE}>{title}</h3>
      <p className={CARD_COPY}>{children}</p>
      {action}
    </article>
  );
}

/**
 * "Find your way in." (Figma 711:1440, tablet 711:1892, mobile 711:2305):
 * the heading (Jade) and its line, side by side on desktop; two ways in,
 * the local chapter (white, "Find a chapter" to the NeighborNets map) and
 * the expansion team (Obsidian, its address as a mailto), side by side on
 * desktop and stacked below; a rule; and "Still getting to know us?" with
 * "Explore the FAQs" (the About page's FAQ).
 *
 * Each card's surface morphs into an organic blob under a fine pointer
 * (find-your-way-section.module.css). Behind it all, the pale shape drifts
 * with the scroll (ScrollDrift, the About FAQ's drift), paint-contained on
 * its own layer; static under reduced motion. As in Figma it is not cut at
 * the section's edges: it bleeds up behind "Get in touch" (the section has
 * no clip and no background of its own; the page's wrapper is the Warm Snow
 * behind both, clips the sides, and stacks the shape under every section's
 * content) and runs on under the closing CTA, which covers it.
 */
export function FindYourWaySection() {
  return (
    <section
      aria-labelledby="find-your-way-heading"
      className="relative text-brand-obsidian"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-360"
      >
        <ScrollDrift
          token="--about-faq-shape-drift"
          fallback={96}
          className="absolute -top-49.5 -left-395.25 h-586 w-750.5 will-change-transform contain-paint xl:-top-62.5 xl:-left-195.25"
        >
          <svg viewBox="0 0 3002 2344" className="size-full fill-landing-pale">
            <path d={SHAPE} />
          </svg>
        </ScrollDrift>
      </div>
      <div className="relative mx-auto max-w-360 px-8 pt-16.75 pb-20 md:px-16 md:pb-36 xl:px-20 xl:pb-28">
        <TextReveal className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <h2
            id="find-your-way-heading"
            className="text-mobile-section font-extrabold text-brand-jade md:text-tablet-section xl:flex-1 xl:text-landing-section"
          >
            Find your way in.
          </h2>
          <p className="text-body font-medium md:text-article-title xl:flex-1 xl:text-landing-copy">
            You don’t need to have it all figured out. Start with what brings
            you here.
          </p>
        </TextReveal>

        <div className="mt-12 grid gap-14 md:mt-14 xl:mt-16 xl:grid-cols-2">
          <WayCard
            tone="light"
            title="Meet your local chapter."
            action={
              <StandardButton href="/neighbornets" label="Find a chapter" />
            }
          >
            Find a brothers or sisters NeighborNet near you. Explore local
            gatherings and connect with the people who make them happen.
          </WayCard>
          <WayCard
            tone="dark"
            title="Start something meaningful."
            action={
              <StandardButton
                href="mailto:expansion@ymsite.com"
                label="expansion@ymsite.com"
                tone="dark"
              />
            }
          >
            No chapter nearby? Our expansion team can connect you with
            leadership and resources to help you start a NeighborNet.
          </WayCard>
        </div>

        <div aria-hidden className="mt-12 h-px bg-border md:mt-16" />

        <div className="mt-12 flex flex-col gap-12 md:mt-16 md:flex-row md:items-center md:gap-15">
          <div className="md:flex-1">
            <h3 className={CARD_TITLE}>Still getting to know us?</h3>
            <p className={cn("mt-4", CARD_COPY)}>
              Find answers about joining, age groups, membership and more.
            </p>
          </div>
          <StandardButton
            href="/about#faq"
            label="Explore the FAQs"
            className="md:shrink-0"
          />
        </div>
      </div>
    </section>
  );
}
