"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * A `position: sticky` block pinned at the viewport's vertical centre, as
 * the landing's "What we're all about" copy is (all-about-motion.tsx): its
 * sticky `top` is written in px, (viewport height − its height) / 2, never
 * below 0, again whenever it or the viewport resizes. Sticky, never fixed
 * (the footer's Easter egg transforms the page), so its container still
 * releases it as the container ends.
 *
 * `media` is when it pins (`className` should make it sticky at the same
 * breakpoint, e.g. `xl:sticky` with `(width >= 80rem)`); otherwise its top
 * is cleared and it sits in the flow.
 */
export function CenteredSticky({
  media,
  className,
  children,
}: {
  media: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const query = window.matchMedia(media);
    const place = () => {
      element.style.top = query.matches
        ? `${Math.max(0, (document.documentElement.clientHeight - element.offsetHeight) / 2)}px`
        : "";
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(element);
    window.addEventListener("resize", place);
    query.addEventListener("change", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
      query.removeEventListener("change", place);
      element.style.top = "";
    };
  }, [media]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
