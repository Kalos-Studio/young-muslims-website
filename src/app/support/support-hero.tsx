import { getImageProps } from "next/image";
import { createElement, type ReactNode } from "react";

import {
  StickyHero,
  stickyHeroMediaClassName,
} from "@/components/site/sticky-hero";
import { StandardButton } from "@/components/ui/standard-button";
import { cn } from "@/lib/utils";

import heroDesktop from "../../../design-assets/figma/support/hero/hero-desktop.jpg";
import heroMobile from "../../../design-assets/figma/support/hero/hero-mobile.jpg";
import heroTablet from "../../../design-assets/figma/support/hero/hero-tablet.jpg";
import styles from "./support-hero.module.css";

const ALT = "Young Muslims sisters embracing in a group hug beside a lake";

/**
 * The photo, art-directed: each frame's crop of the sisters by the lake
 * (scripts/support-hero-assets.mjs), desktop from `xl`, tablet from `md`,
 * mobile below. It covers the hero.
 */
function HeroPhoto() {
  const common = { alt: ALT, sizes: "100vw", loading: "eager" as const };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: heroDesktop });
  const {
    props: { srcSet: tablet },
  } = getImageProps({ ...common, src: heroTablet });
  const {
    props: { srcSet: mobile, ...img },
  } = getImageProps({ ...common, src: heroMobile });
  return (
    <picture>
      <source media="(width >= 80rem)" srcSet={desktop} />
      <source media="(width >= 48rem)" srcSet={tablet} />
      <source srcSet={mobile} />
      <img
        {...img}
        alt={ALT}
        fetchPriority="high"
        className={stickyHeroMediaClassName}
      />
    </picture>
  );
}

/**
 * The Support hero (Figma 415:1573, tablet 447:2198, mobile 447:2755;
 * DESIGN-SYSTEM.md, "Support hero"): the site's sticky shell (StickyHero)
 * with the sisters by the lake under Figma's 32% Obsidian tint, its own wave
 * (SupportHeroWave) handing off to the page below.
 *
 * The donation card sits beside the copy on desktop and below it on
 * smaller screens. Keep #donate as the target for both Support links.
 */
export function SupportHero({ children }: { children: ReactNode }) {
  return (
    <StickyHero
      label="Support Young Muslims"
      wave="support"
      fit
      media={
        <>
          <HeroPhoto />
          {/* Figma's tint over the photo (its second fill: Obsidian 32%),
              keeping the white copy legible. */}
          <div aria-hidden className="absolute inset-0 bg-brand-obsidian/32" />
        </>
      }
      overlay={
        <div
          className={cn(
            "mx-auto flex w-full max-w-360 flex-col items-center gap-9 px-8 pt-26 md:gap-18 md:px-16 md:pt-30.25 xl:flex-row xl:justify-between xl:gap-0 xl:pt-24.25 xl:pr-28 xl:pl-22.25",
            styles.overlay,
          )}
        >
          <div className="flex w-full max-w-160 flex-col gap-3 text-center text-brand-pure-white xl:w-157.75 xl:max-w-none xl:gap-4 xl:text-left">
            <h1
              id="support-title"
              className="font-display text-mobile-display xl:text-landing-display"
            >
              YOUR SUPPORT <br className="max-md:hidden" />
              REACHES THE NEXT ONE
            </h1>
            <p className="text-nav font-semibold md:text-body xl:text-landing-hero-subtitle">
              Every NeighborNet, every retreat, every young Muslim who walks in
              and finds their people — it runs on support like yours.
            </p>
          </div>
          <div className="-mx-6 self-stretch sm:mx-0 sm:w-full sm:max-w-160 sm:self-auto xl:w-96 xl:max-w-none">
            <div
              id="donate"
              className="mx-auto grid min-h-94 w-full max-w-96 scroll-mt-40 content-center bg-brand-warm-snow py-4 text-center text-brand-obsidian md:px-4"
            >
              {/* Nizam inserts the General campaign iframe here. Keep a
                  contact option if the embed script is blocked. */}
              {createElement("nizam-element", {
                id: "el_6jxpcdt1",
                class: "peer block min-w-0",
              })}
              <div className="hidden peer-empty:block">
                <StandardButton
                  href="/contact"
                  label="Contact us about giving"
                />
              </div>
            </div>
          </div>
        </div>
      }
    >
      <div className="bg-background">{children}</div>
    </StickyHero>
  );
}
