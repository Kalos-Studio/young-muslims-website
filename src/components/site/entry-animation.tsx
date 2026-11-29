"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useLayoutEffect, useRef, useState } from "react";

import { BlobReveal, readTimeToken } from "./blob-reveal";
import { entryPhotos } from "./entry-photos";
import styles from "./entry-animation.module.css";

const VIDEO_READY_TIMEOUT_MS = 5_000;
/**
 * The most the entry waits for its photos and the landing page's images
 * before revealing anyway: a stalled or failed asset must never trap the
 * visitor on the entry screen. Normally everything is ready well before
 * this (about 2.5s locally) and the reveal follows the assets, as before.
 */
const ASSET_WAIT_TIMEOUT_MS = 5_000;
/** Extra time after the reveal's duration before the safety finish runs. */
const REVEAL_SAFETY_MS = 500;

type Stage = "flashing" | "revealing" | "done";

/**
 * Routes that load without the entry: a Feed article (`/blog/<slug>`),
 * which The Feed opens in a new tab for a quick read, so a full entry on
 * every one would be in the way. Decided from the path on the server too,
 * so the overlay is never painted there (no flash).
 */
function skipsEntry(pathname: string | null) {
  return /^\/blog\/[^/]+\/?$/.test(pathname ?? "");
}

async function preloadImage(src: string) {
  const image = new window.Image();
  image.src = src;
  try {
    await image.decode();
  } catch {
    // A failed asset should not leave the entry overlay on screen forever.
  }
}

async function waitForPageImage(image: HTMLImageElement) {
  image.loading = "eager";
  if (!image.complete) {
    await new Promise<void>((resolve) => {
      image.addEventListener("load", () => resolve(), { once: true });
      image.addEventListener("error", () => resolve(), { once: true });
    });
  }

  try {
    await image.decode();
  } catch {
    // Decode can reject for an image that failed to load.
  }
}

function waitForVideo(video: HTMLVideoElement) {
  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA || video.error) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    const finish = () => {
      window.clearTimeout(timeout);
      video.removeEventListener("loadeddata", finish);
      video.removeEventListener("error", finish);
      resolve();
    };
    const timeout = window.setTimeout(finish, VIDEO_READY_TIMEOUT_MS);

    video.addEventListener("loadeddata", finish, { once: true });
    video.addEventListener("error", finish, { once: true });

    // The media can become ready between the initial check and listener setup.
    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA || video.error) {
      finish();
    }
  });
}

async function waitForLandingContent() {
  const landingPage = document.querySelector<HTMLElement>(
    "[data-landing-page]",
  );
  if (!landingPage) return;

  const pageImages = Array.from(landingPage.querySelectorAll("img"));
  const svgImageSources = Array.from(landingPage.querySelectorAll("svg image"))
    .map((image) => image.getAttribute("href"))
    .filter((src): src is string => Boolean(src));
  const videos = Array.from(landingPage.querySelectorAll("video"));

  await Promise.all([
    document.fonts.ready,
    ...pageImages.map(waitForPageImage),
    ...[...new Set(svgImageSources)].map(preloadImage),
    ...videos.map(waitForVideo),
  ]);
}

/** Shows one photo layer of the entry wordmark and hides the rest. */
function showEntryPhoto(index: number) {
  document
    .querySelectorAll<SVGImageElement>("[data-entry-photo]")
    .forEach((layer) => {
      layer.setAttribute(
        "opacity",
        layer.dataset.entryPhoto === String(index) ? "1" : "0",
      );
    });
}

/**
 * The first-load entry sequence. `screen` (the server-rendered EntryScreen)
 * is on screen at first paint; photos flash through its wordmark, and once
 * the page underneath is ready (or `ASSET_WAIT_TIMEOUT_MS` has passed, so a
 * stalled asset never traps the visitor) the whole screen wipes away with a
 * centre-origin BlobReveal: a blob grows from the middle of the composition
 * and uncovers the page outward.
 *
 * Contract other code relies on: while playing, `<html>` has an inline
 * `overflow: hidden` (the footer Easter egg and Lenis both check it), scroll
 * restoration is manual and the page is scrolled to the top unless the URL
 * has a hash, and the overlay carries `data-entry-animation`. All of it is
 * restored on finish. Under reduced motion the overlay is hidden and the
 * sequence finishes immediately. A route in `skipsEntry` (a Feed article)
 * starts finished: no overlay, no scroll lock.
 */
export function EntryAnimation({
  children,
  screen,
}: {
  children: ReactNode;
  screen: ReactNode;
}) {
  // Read once, at the first load: later client navigations never replay
  // the entry anyway.
  const pathname = usePathname();
  const [skipped] = useState(() => skipsEntry(pathname));
  const [stage, setStage] = useState<Stage>(skipped ? "done" : "flashing");
  const finishRef = useRef(() => {});

  useLayoutEffect(() => {
    if (skipped) return;
    const shouldResetScroll = window.location.hash === "";
    const previousScrollRestoration = window.history.scrollRestoration;
    const isLandingPage = Boolean(
      document.querySelector("[data-landing-page]"),
    );
    let cancelled = false;
    let finished = false;
    let frameTimer: number | undefined;
    const timers: number[] = [];
    const previousOverflow = document.documentElement.style.overflow;

    const finish = () => {
      if (cancelled || finished) return;
      finished = true;
      if (shouldResetScroll) window.scrollTo(0, 0);
      window.history.scrollRestoration = previousScrollRestoration;
      document.documentElement.style.overflow = previousOverflow;
      setStage("done");
    };
    finishRef.current = finish;

    if (shouldResetScroll) {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.push(window.setTimeout(finish, 0));

      return () => {
        cancelled = true;
        timers.forEach(window.clearTimeout);
        window.history.scrollRestoration = previousScrollRestoration;
      };
    }

    document.documentElement.style.overflow = "hidden";
    // Wait for the assets OR the deadline, whichever comes first: one
    // deadline from mount covers both waits.
    const deadline = new Promise<void>((resolve) => {
      timers.push(window.setTimeout(resolve, ASSET_WAIT_TIMEOUT_MS));
    });
    const landingContentReady = Promise.race([
      isLandingPage ? waitForLandingContent() : Promise.resolve(),
      deadline,
    ]);
    const photosReady = Promise.race([
      Promise.all(entryPhotos.map((photo) => preloadImage(photo.src))),
      deadline,
    ]);

    // Each photo gets an equal share of the flash; the last one is held.
    const frameDuration =
      readTimeToken("--duration-entry-flash", 1200) / entryPhotos.length;
    const holdDuration = readTimeToken("--duration-entry-hold", 140);
    const lastPhoto = entryPhotos.length - 1;
    let photoIndex = 0;

    void photosReady.then(() => {
      if (cancelled) return;

      frameTimer = window.setInterval(() => {
        photoIndex = (photoIndex + 1) % entryPhotos.length;
        showEntryPhoto(photoIndex);
      }, frameDuration);

      const minimumCycle = new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, frameDuration * lastPhoto));
      });

      void Promise.all([minimumCycle, landingContentReady]).then(() => {
        if (cancelled) return;
        window.clearInterval(frameTimer);
        showEntryPhoto(lastPhoto);
        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setStage("revealing");
            // BlobReveal reports completion; this only guards against a
            // transition that never ends.
            timers.push(
              window.setTimeout(
                finish,
                readTimeToken("--duration-blob-reveal", 700) + REVEAL_SAFETY_MS,
              ),
            );
          }, holdDuration),
        );
      });
    });

    return () => {
      cancelled = true;
      window.clearInterval(frameTimer);
      timers.forEach(window.clearTimeout);
      document.documentElement.style.overflow = previousOverflow;
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, [skipped]);

  return (
    <>
      <div className={styles.site}>{children}</div>

      {stage !== "done" ? (
        <BlobReveal
          aria-hidden="true"
          data-entry-animation
          revealing={stage === "revealing"}
          origin="center"
          onRevealed={() => finishRef.current()}
          className={styles.root}
        >
          {screen}
        </BlobReveal>
      ) : null}
    </>
  );
}
