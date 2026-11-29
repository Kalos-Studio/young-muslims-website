"use client";

import { useEffect, useRef, useState } from "react";

import { StandardButton } from "@/components/ui/standard-button";
import type { BlogPost } from "@/lib/blog";
import { REDUCED_MOTION } from "@/lib/shape-motion";
import { cn } from "@/lib/utils";

import { BlogCoverImage } from "./blog-cover-image";
import { CategoryTag } from "./category-tag";

/*
 * How long each featured post shows before the next slides in (autoplay).
 * Behaviour, not a visual value: the slide itself moves on the transition
 * below.
 */
const AUTOPLAY_MS = 7000;

/** Material `chevron_left` (vendored), mirrored for the forward chevron. */
function Chevron({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 -960 960 960"
      className={cn(
        "size-full fill-current",
        direction === "next" && "-scale-x-100",
      )}
    >
      <path d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z" />
    </svg>
  );
}

const CONTAINER = "mx-auto w-full max-w-360 px-8 md:px-16 xl:px-20";

/**
 * One featured post, full bleed (Figma 456:3918, tablet 465:643, mobile
 * 467:1202): its cover, a static Obsidian gradient rising from the foot to
 * the middle (so the text holds over a bright cover; the hero's scroll
 * dimming, StickyHeroTint, is separate and starts clear), its category
 * tag, the title (Boldonse, uppercase), the summary (clamped to Figma's
 * lines: 5 / 4 / 7) and "Read article" (StandardButton `outline`, a new
 * tab).
 */
function FeaturedSlide({
  slide,
  preload,
}: {
  slide: BlogPost;
  preload: boolean;
}) {
  return (
    <>
      <BlogCoverImage
        src={slide.heroImage ?? slide.image}
        coverImage={slide.coverImage}
        wide
        alt=""
        fill
        preload={preload}
        // A Sanity cover is cropped to the hero's shape; a local photo (3:2)
        // is not, and on a tall screen it fills the hero's height (85% of
        // the viewport) at 1.5 x that width, wider than the viewport.
        sizes={slide.coverImage ? "100vw" : "max(100vw, 128vh)"}
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-t from-brand-obsidian/64 via-brand-obsidian/40 via-25% to-transparent to-55%"
      />
      <div className={cn("relative pt-28 pb-40 md:pt-32", CONTAINER)}>
        <CategoryTag category={slide.category} />
        <h2 className="mt-4 font-display text-item-display-mobile text-brand-pure-white uppercase md:mt-5 md:text-item-display xl:mt-4 xl:max-w-200 xl:text-tablet-display">
          {slide.title}
        </h2>
        <p className="mt-4 line-clamp-7 text-body font-medium text-brand-warm-snow md:mt-5 md:line-clamp-4 md:max-w-142.25 md:text-article-title xl:mt-4 xl:line-clamp-5 xl:text-landing-copy">
          {slide.excerpt}
        </p>
        <StandardButton
          href={`/blog/${slide.id}`}
          label="Read article"
          tone="outline"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read ${slide.title} (opens in a new tab)`}
          className="mt-8 w-auto md:mt-9 xl:mt-10"
        />
      </div>
    </>
  );
}

/** The slide's frame: the hero's full size, its text at the foot. */
const SLIDE_FRAME = "relative col-start-1 row-start-1 flex min-w-0 items-end";

/**
 * The Feed's hero media (inside StickyHero, `wave="flat"`: pinned, dimming
 * as the listing rises over it, no wave): the featured posts (Sanity's
 * `featured`). The carousel is gated on more than one: with exactly one it
 * is a still hero (FeaturedSlide alone), and the carousel's state, timers
 * and controls never mount; with none, nothing.
 */
export function FeaturedBlogCarousel({ slides }: { slides: BlogPost[] }) {
  if (slides.length === 0) return null;
  if (slides.length === 1) {
    return (
      <div className="grid size-full">
        <div className={SLIDE_FRAME}>
          <FeaturedSlide slide={slides[0]} preload />
        </div>
      </div>
    );
  }
  return <Carousel slides={slides} />;
}

/**
 * Two or more featured posts: square indicators at the foot and chevrons
 * (at the sides from tablet, beside the indicators on phones), and it
 * advances on its own every AUTOPLAY_MS, pausing while the pointer is over
 * it or focus is in it, while the listing covers it (StickyHeroCover's
 * `data-covered`) or the tab is hidden, and not at all under reduced
 * motion.
 */
function Carousel({ slides }: { slides: BlogPost[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [transition, setTransition] = useState<{
    to: number;
    direction: -1 | 1;
    started: boolean;
  } | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(true);
  const [announce, setAnnounce] = useState(false);

  useEffect(() => {
    if (!transition || transition.started) return;
    let secondFrame = 0;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        setTransition((current) => current && { ...current, started: true });
      });
    });
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [transition]);

  useEffect(() => {
    const preference = window.matchMedia(REDUCED_MOTION);
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  // Autoplay only while the hero can be seen: pinned, it is always in the
  // viewport, so "seen" is not covered by the listing (StickyHeroCover marks
  // the hero) and a visible tab.
  useEffect(() => {
    const hero = rootRef.current?.closest<HTMLElement>("[data-sticky-hero]");
    const update = () =>
      setVisible(!document.hidden && !hero?.hasAttribute("data-covered"));
    const observer = new MutationObserver(update);
    if (hero)
      observer.observe(hero, {
        attributes: true,
        attributeFilter: ["data-covered"],
      });
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  function goToSlide(to: number, direction: -1 | 1, instant: boolean) {
    if (transition || to === activeIndex) return;
    if (instant || window.matchMedia(REDUCED_MOTION).matches) {
      setActiveIndex(to);
      return;
    }
    setTransition({ to, direction, started: false });
  }

  function moveSlide(direction: -1 | 1, instant: boolean) {
    goToSlide(
      (activeIndex + direction + slides.length) % slides.length,
      direction,
      instant,
    );
  }

  const playing = !reduced && !hovered && !focused && visible && !transition;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setAnnounce(false);
      moveSlide(1, false);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
    // moveSlide reads this render's state; the timer restarts per slide.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, activeIndex]);

  return (
    <div
      ref={rootRef}
      aria-roledescription="carousel"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setFocused(false);
      }}
      className="relative isolate grid size-full overflow-hidden"
    >
      {slides.map((slide, index) => {
        const active = index === activeIndex;
        const incoming = index === transition?.to;
        let position = "translate-x-0";
        if (transition) {
          if (active && transition.started)
            position =
              transition.direction === 1
                ? "-translate-x-full"
                : "translate-x-full";
          if (incoming && !transition.started)
            position =
              transition.direction === 1
                ? "translate-x-full"
                : "-translate-x-full";
        }
        return (
          <div
            key={slide.id}
            aria-hidden={!active}
            aria-roledescription="slide"
            inert={!active}
            onTransitionEnd={(event) => {
              if (event.target !== event.currentTarget || !transition?.started)
                return;
              setActiveIndex(transition.to);
              setTransition(null);
            }}
            className={cn(
              SLIDE_FRAME,
              active || incoming ? "visible" : "invisible",
              transition?.started
                ? "transition-transform duration-300 ease-in-out"
                : "transition-none",
              position,
            )}
          >
            <FeaturedSlide slide={slide} preload={index === 0} />
          </div>
        );
      })}

      <p className="sr-only" aria-live={announce ? "polite" : "off"}>
        {`Featured post ${activeIndex + 1} of ${slides.length}: ${slides[activeIndex]?.title}`}
      </p>
      <div className="pointer-events-none absolute inset-x-0 bottom-26 z-10">
        <div className={CONTAINER}>
          <div className="pointer-events-auto flex w-fit gap-2.5">
            {slides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show featured post ${index + 1}: ${item.title}`}
                aria-pressed={index === activeIndex}
                onClick={(event) => {
                  setAnnounce(true);
                  goToSlide(
                    index,
                    index > activeIndex ? 1 : -1,
                    event.detail === 0,
                  );
                }}
                className={cn(
                  "size-4 border border-brand-warm-snow outline-none focus-visible:ring-2 focus-visible:ring-brand-warm-snow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-obsidian",
                  index === activeIndex
                    ? "bg-brand-warm-snow"
                    : "bg-transparent",
                )}
              />
            ))}
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-label="Previous featured post"
        onClick={(event) => {
          setAnnounce(true);
          moveSlide(-1, event.detail === 0);
        }}
        className="absolute right-20 bottom-24 z-20 size-8 text-brand-warm-snow outline-none focus-visible:ring-2 focus-visible:ring-brand-warm-snow md:top-1/2 md:right-auto md:bottom-auto md:left-2 md:size-12 md:-translate-y-1/2 xl:size-16"
      >
        <Chevron direction="previous" />
      </button>
      <button
        type="button"
        aria-label="Next featured post"
        onClick={(event) => {
          setAnnounce(true);
          moveSlide(1, event.detail === 0);
        }}
        className="absolute right-8 bottom-24 z-20 size-8 text-brand-warm-snow outline-none focus-visible:ring-2 focus-visible:ring-brand-warm-snow md:top-1/2 md:right-2 md:bottom-auto md:size-12 md:-translate-y-1/2 xl:size-16"
      >
        <Chevron direction="next" />
      </button>
    </div>
  );
}
