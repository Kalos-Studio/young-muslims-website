"use client";

import { useLayoutEffect, useRef } from "react";

import { REDUCED_MOTION, trackPointerDrift } from "@/lib/shape-motion";

/**
 * The mission and vision photo's cursor drift. It fills the section (an
 * invisible layer) and, with a fine pointer and while the section is on
 * screen, moves the photo's pointer layer sideways (`data-mission="photo"`) towards
 * the cursor by `--about-mission-pointer-drift` (the shared cursor drift,
 * read once a frame, eased by a compositor transition). Nothing follows a
 * touch; under reduced motion nothing moves. The shapes' scroll drift is
 * ScrollDrift's.
 */
export function MissionVisionMotion() {
  const targetRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = targetRef.current?.parentElement;
    if (!section || window.matchMedia(REDUCED_MOTION).matches) return;
    const photo = section.querySelector<HTMLElement>('[data-mission="photo"]');
    if (!photo) return;
    return trackPointerDrift(
      section,
      [{ element: photo, depth: 1 }],
      "--about-mission-pointer-drift",
      // Sideways only: the photo stands on the section's foot, and rising
      // would show a sliver of cyan under it.
      { axes: "x" },
    );
  }, []);

  return (
    <div
      ref={targetRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}
