"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { TextReveal } from "@/components/site/text-reveal";
import { DropdownOption, DropdownPanel } from "@/components/ui/dropdown-menu";
import { MaterialIcon } from "@/components/ui/material-icon";
import type { BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

import { parseDate, PostCard } from "./post-card";

/* The filters: each tab's label and the category it shows (All: every one). */
const CATEGORIES = [
  { label: "All", category: null },
  { label: "Resources", category: "Resource" },
  { label: "Articles", category: "Article" },
  { label: "Toolkits", category: "Toolkit" },
] as const satisfies readonly {
  label: string;
  category: BlogPost["category"] | null;
}[];
type CategoryLabel = (typeof CATEGORIES)[number]["label"];

const SORT_ORDERS = ["Newest", "Oldest", "A–Z"] as const;
type SortOrder = (typeof SORT_ORDERS)[number];

/* The Feed's outlined controls (Figma 463:7): 1px Obsidian, 16px padding. */
const BOX =
  "border border-brand-obsidian p-4 text-nav font-bold text-brand-obsidian outline-none focus-visible:ring-2 focus-visible:ring-brand-royal focus-visible:ring-offset-2 focus-visible:ring-offset-brand-warm-snow";

/** The Feed's search field (Figma 463:3): an Obsidian underline. */
function SearchField({
  query,
  onQuery,
  onBlur,
  focusOnMount = false,
  className,
}: {
  query: string;
  onQuery: (query: string) => void;
  onBlur?: () => void;
  /** Take focus when it appears (the tablet field, opened from its icon). */
  focusOnMount?: boolean;
  className: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focusOnMount) inputRef.current?.focus();
  }, [focusOnMount]);
  return (
    <label
      className={cn(
        "flex min-w-0 items-center gap-3 border-b border-brand-obsidian p-4 text-brand-obsidian transition-colors focus-within:border-brand-royal motion-reduce:transition-none",
        className,
      )}
    >
      <MaterialIcon name="search" size={18} />
      <span className="sr-only">Search the Feed</span>
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        onBlur={onBlur}
        placeholder="Search the Feed…"
        className="min-w-0 flex-1 bg-transparent text-nav font-bold text-brand-obsidian outline-none placeholder:text-brand-obsidian"
      />
    </label>
  );
}

/**
 * The desktop category tabs (Figma 463:2): Figtree 14px on the muted
 * track, the selected one on a Warm Snow tile that slides to the tab you
 * pick. The tile moves by transform alone (translate and scaleX from the
 * track's width, written from the tabs' measured boxes; composited), and
 * jumps under reduced motion. Hidden below desktop, where the menu
 * filters instead.
 */
function CategoryTabs({
  category,
  onCategory,
}: {
  category: CategoryLabel;
  onCategory: (category: CategoryLabel) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const tile = tileRef.current;
    if (!track || !tile) return;
    const place = () => {
      const tab = track.querySelector<HTMLElement>("[aria-pressed=true]");
      if (!tab || track.clientWidth === 0) return;
      tile.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth / track.clientWidth})`;
      // Placed once without motion (unseen until then); from then on it
      // slides.
      if (!tile.hasAttribute("data-ready"))
        requestAnimationFrame(() => tile.setAttribute("data-ready", ""));
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(track);
    return () => observer.disconnect();
  }, [category]);

  return (
    <div
      ref={trackRef}
      role="group"
      aria-label="Filter the Feed by category"
      className="relative isolate hidden w-fit gap-4 bg-muted p-1.5 xl:flex"
    >
      <span
        ref={tileRef}
        aria-hidden
        className="invisible absolute inset-y-1.5 left-0 -z-10 w-full origin-left bg-brand-warm-snow data-ready:visible motion-safe:data-ready:transition-transform motion-safe:data-ready:duration-300 motion-safe:data-ready:ease-in-out"
      />
      {CATEGORIES.map((item) => {
        const active = category === item.label;
        return (
          <button
            key={item.label}
            type="button"
            aria-pressed={active}
            onClick={() => onCategory(item.label)}
            className={cn(
              "p-3 text-nav text-brand-obsidian transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-royal focus-visible:ring-inset motion-reduce:transition-none",
              active
                ? "font-bold"
                : "font-semibold hover:bg-brand-warm-snow/60",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * A Feed menu (the sort, and the category filter below desktop): a 1px
 * Obsidian box showing the current choice and a chevron that turns over
 * when open, opening the site's shared dropdown (DropdownPanel) under it.
 * A click outside or Escape closes it (Escape returns focus to the box);
 * picking a choice closes it and returns focus too.
 */
function FeedMenu<T extends string>({
  value,
  options,
  onChange,
  triggerLabel,
  groupLabel,
  className,
  triggerClassName,
  panelClassName,
}: {
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
  /** The box's accessible name, with the current choice. */
  triggerLabel: string;
  /** The open list's accessible name. */
  groupLabel: string;
  className?: string;
  triggerClassName?: string;
  /** The panel's side and width. */
  panelClassName: string;
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOnOutsideClick(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={menuRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-label={triggerLabel}
        onClick={() => setOpen((current) => !current)}
        className={cn(
          BOX,
          "flex items-center gap-1 transition-colors hover:bg-muted motion-reduce:transition-none",
          triggerClassName,
        )}
      >
        {value}
        <MaterialIcon
          name="keyboard_arrow_down"
          size={18}
          className={cn(
            "transition-transform motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      {open ? (
        <DropdownPanel
          role="group"
          aria-label={groupLabel}
          className={panelClassName}
        >
          {options.map((option) => (
            <DropdownOption
              key={option}
              aria-pressed={value === option}
              selected={value === option}
              onClick={() => {
                onChange(option);
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              {option}
            </DropdownOption>
          ))}
        </DropdownPanel>
      ) : null}
    </div>
  );
}

/**
 * The Feed's listing (Figma 461:4024, tablet 465:847, mobile 467:1357): the
 * heading and its line (TextReveal), the category filter (tabs from
 * desktop, a menu below), the search ("Search the Feed…"; an icon that
 * opens the field on tablet) and the sort, then the posts in three columns
 * on desktop, two on tablet and one on phones.
 */
export function BlogInteractions({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState<CategoryLabel>("All");
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("Newest");
  const [searchOpen, setSearchOpen] = useState(false);

  const filteredPosts = useMemo(() => {
    const wanted = CATEGORIES.find((item) => item.label === category)?.category;
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const filtered = posts.filter((post) => {
      const matchesCategory = !wanted || post.category === wanted;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${post.title} ${post.excerpt} ${post.author ?? ""} ${post.category}`
          .toLocaleLowerCase()
          .includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
    return [...filtered].sort((first, second) => {
      if (sortOrder === "A–Z") return first.title.localeCompare(second.title);
      const dateDifference = parseDate(first.date) - parseDate(second.date);
      return sortOrder === "Newest" ? -dateDifference : dateDifference;
    });
  }, [category, posts, query, sortOrder]);

  return (
    <section
      id="blog-articles"
      aria-labelledby="blog-section-title"
      className="bg-brand-warm-snow"
    >
      <div className="mx-auto w-full max-w-360 px-8 pt-13.25 pb-33.75 md:px-16 md:pt-18.75 md:pb-27.5 xl:px-20 xl:pt-26.25 xl:pb-26.25">
        <TextReveal>
          <div className="flex flex-col gap-4 text-brand-obsidian">
            <h2
              id="blog-section-title"
              className="text-mobile-section font-extrabold md:text-tablet-section xl:text-landing-section"
            >
              What we’ve been talking about.
            </h2>
            <p className="text-body font-medium md:text-article-title xl:text-landing-copy">
              Reflections, recaps, and what’s happening across the NeighborNets.
              Straight from the people living it.
            </p>
          </div>
        </TextReveal>

        <div className="mt-8 flex flex-col gap-4 md:mt-15 md:flex-row md:items-start md:justify-between">
          {/* Below desktop: the category menu (full width on phones), in
              the shared dropdown, as the sort. */}
          <FeedMenu
            value={category}
            options={CATEGORIES.map((item) => item.label)}
            onChange={setCategory}
            triggerLabel={`Category: ${category}`}
            groupLabel="Filter the Feed by category"
            className="md:w-39.5 xl:hidden"
            triggerClassName="w-full justify-between"
            panelClassName="inset-x-0"
          />
          {/* Desktop: the tabs. */}
          <CategoryTabs category={category} onCategory={setCategory} />

          <div className="flex min-w-0 items-start gap-4">
            {/* Phones and desktop: the field. */}
            <SearchField
              query={query}
              onQuery={setQuery}
              className="flex-1 md:hidden xl:flex xl:w-59 xl:flex-none"
            />
            {/* Tablet: an icon that opens the field in its place. */}
            {searchOpen ? (
              <SearchField
                query={query}
                onQuery={setQuery}
                focusOnMount
                onBlur={() => {
                  if (!query) setSearchOpen(false);
                }}
                className="hidden w-59 md:flex xl:hidden"
              />
            ) : (
              <button
                type="button"
                aria-label="Search the Feed"
                onClick={() => setSearchOpen(true)}
                className={cn(BOX, "hidden md:block xl:hidden")}
              >
                <MaterialIcon name="search" size={18} className="block" />
              </button>
            )}

            <FeedMenu
              value={sortOrder}
              options={SORT_ORDERS}
              onChange={setSortOrder}
              triggerLabel={`Sort: ${sortOrder}`}
              groupLabel="Sort the Feed"
              className="shrink-0"
              panelClassName="right-0 w-40"
            />
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}{" "}
          found
        </p>
        {filteredPosts.length > 0 ? (
          <div className="mt-15 grid grid-cols-1 gap-y-10 md:mt-12.5 md:grid-cols-2 md:gap-x-10 md:gap-y-16 xl:mt-16 xl:grid-cols-3 xl:gap-x-17">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="mt-15 border-y border-border py-8 text-body font-medium text-caption md:mt-12.5 xl:mt-16">
            Nothing in the Feed matches that. Try another word or category.
          </p>
        )}
      </div>
    </section>
  );
}
