"use client";

import type { MouseEvent } from "react";

import { smoothScrollTo } from "@/components/site/smooth-scroll-provider";
import { StandardButton } from "@/components/ui/standard-button";

/**
 * Center the donation card within the sticky hero’s scroll range.
 * Keyboard users continue at the card’s first action.
 */
export function SupportFormLink({ className }: { className?: string }) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const box = document.getElementById("donate");
    const hero = box?.closest<HTMLElement>("[data-sticky-hero]");
    const root = hero?.closest<HTMLElement>("[data-sticky-hero-root]");
    if (!box || !hero || !root) return;
    event.preventDefault();
    const fromKeyboard = event.detail === 0;
    const heroTop = root.getBoundingClientRect().top + window.scrollY;
    const boxRect = box.getBoundingClientRect();
    const boxInHero = boxRect.top - hero.getBoundingClientRect().top;
    const runway = Math.max(0, hero.offsetHeight - window.innerHeight);
    const centred = boxInHero + boxRect.height / 2 - window.innerHeight / 2;
    const top = heroTop + Math.min(runway, Math.max(0, centred));
    smoothScrollTo(top, () => {
      if (fromKeyboard)
        box.querySelector<HTMLElement>("iframe, a, button")?.focus();
    });
  };

  return (
    <StandardButton
      label="Support"
      href="#donate"
      onClick={onClick}
      className={className}
    />
  );
}
