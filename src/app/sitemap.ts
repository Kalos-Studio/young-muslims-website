import type { MetadataRoute } from "next";
import { getBlogContent } from "@/lib/sanity/blog";
import { isBlogPostIndexable } from "@/lib/blog";
import { indexablePaths, isSiteIndexable, SITE_ORIGIN } from "@/lib/seo";

import { getStoryContent } from "@/lib/sanity/stories";

// List only pages that search engines may index. Placeholder and preview-only stories and
// excerpt-only posts declare noindex, so listing them would send mixed signals.
// `bun run test:seo` fails if this list and the pages' own robots tags disagree.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isSiteIndexable) return [];
  const [{ posts }, { stories }] = await Promise.all([
    getBlogContent(),
    getStoryContent(),
  ]);
  const paths = [
    ...indexablePaths,
    ...[...stories.values()]
      .filter((story) => !story.placeholder && !story.previewOnly)
      .map((story) => `/stories/${story.slug}`),
    ...posts.filter(isBlogPostIndexable).map((post) => `/blog/${post.id}`),
  ];

  return paths.map((path) => ({ url: new URL(path, SITE_ORIGIN).href }));
}
