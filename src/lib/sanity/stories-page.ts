import { unstable_rethrow } from "next/navigation";
import type { SanityImageObject } from "@sanity/image-url";
import { cache } from "react";

import { sanityDataset, sanityProjectId } from "./config";

const defaults = {
  heroHeading: "THIS IS YOUNG MUSLIMS",
  heroSubtitle: "Real brothers and sisters, real stories.",
  galleryHeadingFirst: "Pick someone.",
  galleryHeadingSecond: "Get their story.",
  galleryDescription:
    "Every person here found something at Young Muslims worth talking about. Select anyone to see their experience.",
  teamHeading: "Or hear from the Young Muslims team.",
  teamDescription:
    "Learn a bit about where the people that run Young Muslims came from.",
  seoTitle: "Stories",
  seoDescription: "The impact YM has had on people, in their words.",
};

export type StoriesPagePhoto = SanityImageObject & { alt: string };
type StoriesPageDocument = {
  [Field in keyof typeof defaults]?: string | null;
} & {
  heroImage?: StoriesPagePhoto | null;
  closingImage?: StoriesPagePhoto | null;
};

const query = `*[_type == "storiesPage" && _id == "storiesPage"][0] {
  heroHeading, heroSubtitle, galleryHeadingFirst, galleryHeadingSecond,
  galleryDescription, teamHeading, teamDescription, seoTitle, seoDescription,
  heroImage {asset, crop, hotspot, alt},
  closingImage {asset, crop, hotspot, alt}
}`;

export const getStoriesPageContent = cache(async () => {
  let page: StoriesPageDocument | null = null;
  try {
    const url = new URL(
      `https://${sanityProjectId}.api.sanity.io/v2026-02-01/data/query/${sanityDataset}`,
    );
    url.searchParams.set("query", query);
    url.searchParams.set("perspective", "published");
    const response = await fetch(url, { next: { revalidate: 60 } });
    if (!response.ok) {
      throw new Error(
        `Unable to load Sanity Stories page (${response.status})`,
      );
    }
    const { result } = (await response.json()) as {
      result: StoriesPageDocument | null;
    };
    page = result;
  } catch (error) {
    unstable_rethrow(error);
    console.error(error);
  }

  const copy = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof typeof defaults)[]) {
    copy[key] = page?.[key]?.trim() || defaults[key];
  }

  return {
    ...copy,
    heroImage:
      page?.heroImage?.asset && page.heroImage.alt?.trim()
        ? page.heroImage
        : null,
    closingImage:
      page?.closingImage?.asset && page.closingImage.alt?.trim()
        ? page.closingImage
        : null,
  };
});
