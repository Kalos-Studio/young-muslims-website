"use client";

import type { MouseEvent, ReactNode } from "react";

import { smoothScrollTo } from "./smooth-scroll-provider";

/**
 * Return to the top and move keyboard focus to the donation card’s
 * first action. Without JavaScript the link follows href.
 */
export function ClosingCtaTopLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const fromKeyboard = event.detail === 0;
    smoothScrollTo(0, () => {
      if (!fromKeyboard) return;
      document
        .getElementById("donate")
        ?.querySelector<HTMLElement>("iframe, a, button")
        ?.focus();
    });
  };

  return (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
