import { getImageProps } from "next/image";
import type { ReactNode } from "react";

import {
  StickyHero,
  stickyHeroMediaClassName,
} from "@/components/site/sticky-hero";

import heroDesktop from "../../../design-assets/figma/contact/hero-desktop.jpg";
import heroMobile from "../../../design-assets/figma/contact/hero-mobile.jpg";
import heroTablet from "../../../design-assets/figma/contact/hero-tablet.jpg";

const ALT =
  "A large group of Young Muslims sisters together at a gathering, under an arch of blue, gold and white balloons";

/**
 * The photo, art-directed: each frame's crop of the sisters' gathering
 * (scripts/contact-assets.mjs), desktop from `xl`, tablet from `md`,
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
 * The Contact hero (Figma 479:135, tablet 711:1716, mobile 711:2123): the
 * site's sticky shell (StickyHero, 85dvh, pinned and dimming as the page
 * covers it) with the sisters' gathering under Figma's 32% Obsidian tint,
 * "IT STARTS WITH A SALAAM" (Boldonse) and its subline centred over it.
 * The page rises over it behind the Contact wave (ContactHeroWave), the
 * wavier band drawn for this page. The header goes clear over it
 * (StickyHero's `data-header-hero` marker).
 */
export function ContactHero({ children }: { children: ReactNode }) {
  return (
    <StickyHero
      label="It starts with a salaam"
      wave="contact"
      media={
        <>
          <HeroPhoto />
          <div aria-hidden className="absolute inset-0 bg-brand-obsidian/32" />
        </>
      }
      overlay={
        <div className="mx-auto flex w-full max-w-360 flex-col items-center gap-3 px-8 text-center text-brand-pure-white md:px-16 xl:gap-4 xl:px-20">
          <h1
            id="contact-title"
            className="max-w-173 font-display text-mobile-display text-balance uppercase xl:text-landing-display short:text-mobile-display"
          >
            It starts with a salaam
          </h1>
          <p className="max-w-137.75 text-nav font-semibold text-balance md:text-body xl:max-w-173 xl:text-landing-hero-subtitle">
            Looking for your people? Have an idea for your community? Let’s help
            you take the next step.
          </p>
        </div>
      }
    >
      {children}
    </StickyHero>
  );
}
