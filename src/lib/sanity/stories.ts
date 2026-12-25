import { unstable_rethrow } from "next/navigation";
import { cache } from "react";
import type { SanityImageObject } from "@sanity/image-url";
import type { StaticImageData } from "next/image";

import ymb from "../../../design-assets/logos/ymblogo.png";
import yms from "../../../design-assets/logos/ymslogo.png";
import { ALUMNI } from "@/app/stories/alumni";
import { GALLERY_PEOPLE, LATTICE_ORDER } from "@/app/stories/gallery-people";
import { STORY_PAGES, type StoryPage } from "@/app/stories/story-pages";
import { sanityDataset, sanityProjectId } from "./config";
import { sanityImageUrl } from "./image";

type StoryListing = {
  slug: string;
  name: string;
  image: StaticImageData | string;
  logoBackground?: string;
};
export type GalleryListing = StoryListing & {
  mask: string;
  quote: string | null;
  attribution: string | null;
};
export type TeamListing = StoryListing & { role: string; tag: string };

type SanityStory = {
  slug: string;
  name: string;
  gender: StoryPage["gender"];
  headlineFirst: string | null;
  headlineLast: string | null;
  fullStory: boolean | null;
  quote: string;
  narrative: string[] | null;
  heroImage: (SanityImageObject & { alt: string }) | null;
  listingImage: SanityImageObject | null;
} & (
  | {
      variant: "story";
      city: string | null;
      started: string | null;
      turningPoint: string | null;
      now: string | null;
    }
  | { variant: "alumni"; role: string; tag: string }
);

const query = `*[_type == "memberStory" && defined(slug.current)
  && (variant == "story" || variant == "alumni")]
  | order(_createdAt asc, _id asc) {
    "slug": slug.current, name, variant, gender, headlineFirst, headlineLast, quote,
    fullStory, narrative, city, started, turningPoint, now, role, tag,
    "heroImage": select(defined(heroImage.asset) => heroImage {asset, crop, hotspot, alt}),
    "listingImage": select(defined(listingImage.asset) => listingImage {asset, crop, hotspot})
  }`;

async function fetchStories() {
  const url = new URL(
    `https://${sanityProjectId}.api.sanity.io/v2026-02-01/data/query/${sanityDataset}`,
  );
  url.searchParams.set("query", query);
  url.searchParams.set("perspective", "published");
  const response = await fetch(url, { next: { revalidate: 60 } });
  if (!response.ok)
    throw new Error(
      `Unable to load Sanity member stories (${response.status})`,
    );
  const { result } = (await response.json()) as { result: SanityStory[] };
  return result;
}

export const getStoryContent = cache(async () => {
  const documents = await fetchStories().catch((error: unknown) => {
    unstable_rethrow(error);
    console.error(error);
    return [];
  });
  const stories = new Map(STORY_PAGES.map((story) => [story.slug, story]));
  const gallery = new Map<string, GalleryListing>(
    GALLERY_PEOPLE.map(({ slug, name, image, face, quote, attribution }) => [
      slug,
      { slug, name, image, mask: face, quote, attribution },
    ]),
  );
  const previews = new Map<
    string,
    {
      photo: StaticImageData | string;
      photoAlt: string;
      logoBackground?: string;
    }
  >();
  const team = new Map<string, TeamListing>(
    ALUMNI.map(({ slug, name, card, role, tag }) => [
      slug,
      { slug, name, image: card, role, tag },
    ]),
  );

  for (const document of documents) {
    const { slug, name, gender, quote, narrative, heroImage, listingImage } =
      document;
    const existing = stories.get(slug);
    const paragraphs =
      narrative?.map((paragraph) => paragraph.trim()).filter(Boolean) ?? [];
    const first = document.headlineFirst?.trim();
    const last = document.headlineLast?.trim();
    const hasFullStory =
      document.fullStory !== false &&
      !!(first && last && paragraphs.length) &&
      (document.variant === "alumni" ||
        !!(
          document.started?.trim() &&
          document.turningPoint?.trim() &&
          document.now?.trim()
        ));
    const headline: StoryPage["headline"] =
      hasFullStory && first && last ? [first, last] : [name, ""];

    const hero = heroImage ?? listingImage;
    const crop = listingImage ?? heroImage;
    const sister = gender === "sister";
    // This tall original predates Studio face hotspots. Prefer any editor override.
    const portraitSource =
      hero &&
      !hero.hotspot &&
      hero.asset?._ref ===
        "image-66b533bd1c37985d20bc763c851a7ca1dfb1e1c2-598x1761-jpg"
        ? { ...hero, hotspot: { x: 0.4, y: 0.26, width: 0.26, height: 0.2 } }
        : hero;
    const logo = sister ? yms : ymb;
    const logoBackground = hero
      ? undefined
      : sister
        ? "bg-brand-jade"
        : "bg-brand-royal";
    const common = {
      logoBackground,
      slug,
      name,
      gender,
      quote,
      narrative: hasFullStory ? paragraphs : [],
      headline,
      previewOnly: !hasFullStory,
      photo: {
        desktop: hero ? sanityImageUrl(hero, 1440, 981) : logo,
        tablet: hero ? sanityImageUrl(hero, 768, 1024) : logo,
        mobile: hero ? sanityImageUrl(hero, 360, 958) : logo,
      },
      portrait:
        sister && portraitSource
          ? sanityImageUrl(portraitSource, 520, 520)
          : undefined,
      photoAlt: hero
        ? heroImage?.alt || name
        : sister
          ? "Young Muslims Sisters logo"
          : "Young Muslims Brothers logo",
      band: existing?.band ?? (1 as const),
      placeholder: false,
    };
    previews.set(slug, {
      photo: common.photo.desktop,
      photoAlt: common.photoAlt,
      logoBackground,
    });
    if (document.variant === "alumni") {
      const { role, tag } = document;
      team.set(slug, {
        slug,
        name,
        role,
        tag,
        image: crop ? sanityImageUrl(crop, 570, 564) : logo,
        logoBackground,
      });
      gallery.delete(slug);
      stories.set(slug, {
        ...common,
        variant: "alumni",
        attribution: `${name}, ${role}, ${tag}`,
      });
    } else {
      const { started, turningPoint, now } = document;
      const city = document.city?.trim() ?? "";
      const attribution = city ? `${name}, YM ${city}` : name;
      const mask =
        gallery.get(slug)?.mask ??
        GALLERY_PEOPLE[gallery.size % GALLERY_PEOPLE.length].face;
      gallery.set(slug, {
        slug,
        name,
        mask,
        quote,
        attribution,
        image: crop ? sanityImageUrl(crop, 352, 352) : logo,
        logoBackground,
      });
      team.delete(slug);
      stories.set(slug, {
        ...common,
        variant: "story",
        attribution,
        city,
        started: started ?? "",
        turningPoint: turningPoint ?? "",
        now: now ?? "",
      });
    }
  }

  // Start with the designed lattice order, then add CMS-only faces.
  const orderedGallery = new Map<string, GalleryListing>();
  for (const mask of LATTICE_ORDER) {
    const person = GALLERY_PEOPLE.find((item) => item.face === mask);
    const listing = person && gallery.get(person.slug);
    if (listing) orderedGallery.set(listing.slug, listing);
  }
  for (const [slug, listing] of gallery) orderedGallery.set(slug, listing);
  return {
    stories,
    previews,
    gallery: [...orderedGallery.values()].sort(
      (a, b) => Number(previews.has(b.slug)) - Number(previews.has(a.slug)),
    ),
    team: [...team.values()],
  };
});
