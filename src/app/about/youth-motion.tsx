"use client";

import { useLayoutEffect, useRef } from "react";

import {
  armShapeEntrances,
  REDUCED_MOTION,
  trackPointerDrift,
} from "@/lib/shape-motion";

/**
 * The "Built by the youth" section's motion. It fills the section (an
 * invisible layer) and drives what the server rendered, found by
 * `data-youth`:
 *
 * - `face-art`: each face grows in as it fades in, once, as it enters view,
 *   one stagger after the last (the shared shape entrance).
 * - `face`: with a fine pointer, and while the section is on screen, each
 *   face's pointer layer drifts towards the cursor by `--youth-pointer-drift`
 *   times its `data-depth` (the shared cursor drift), eased by a compositor
 *   transition. Nothing follows a touch.
 *
 * Under reduced motion nothing moves: the faces are simply present.
 */
export function YouthMotion() {
  const targetRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = targetRef.current?.parentElement;
    if (!section || window.matchMedia(REDUCED_MOTION).matches) return;
    const all = (name: string) => [
      ...section.querySelectorAll<HTMLElement>(`[data-youth="${name}"]`),
    ];
    const disarm = armShapeEntrances(all("face-art"), {
      duration: "--duration-youth-face",
      fromScale: "--youth-face-from-scale",
      easing: "--ease-youth-face",
      stagger: "--duration-youth-face-stagger",
    });
    const stopPointer = trackPointerDrift(
      section,
      all("face").map((face) => ({
        element: face,
        depth: Number(face.dataset.depth ?? 1),
      })),
      "--youth-pointer-drift",
    );
    return () => {
      disarm?.();
      stopPointer();
    };
  }, []);

  return (
    <div
      ref={targetRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}
