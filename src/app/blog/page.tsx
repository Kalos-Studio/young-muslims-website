import type { Metadata } from "next";

import { ClosingCta } from "@/components/site/closing-cta";
import { StickyHero } from "@/components/site/sticky-hero";

import ymatxRailing from "../../../design-assets/figma/landing-2026/cta/ymatx-railing.jpg";
import { BlogInteractions } from "./blog-interactions";
import { getBlogContent } from "@/lib/sanity-blog";
import { FeaturedBlogCarousel } from "./featured-blog-carousel";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "The Feed",
  description:
    "Reflections, recaps, and what’s happening across the NeighborNets.",
};

export default async function BlogPage() {
  const { posts, featured } = await getBlogContent();
  const rest = (
    <>
      <BlogInteractions posts={posts} />

      <ClosingCta
        image={ymatxRailing}
        alt="Young Muslims brothers in YMATX shirts at a railing, looking out over the city"
        imageFocus="low"
      />
    </>
  );
  return (
    <main data-blog-page className="w-full">
      <h1 className="sr-only">The Feed, from Young Muslims</h1>

      {/* The featured hero pins and dims as the listing rises over it, as
          the other short heroes do, but meets it at a flat edge (no wave). */}
      {featured.length > 0 ? (
        <StickyHero
          label="Featured from The Feed"
          wave="flat"
          media={<FeaturedBlogCarousel slides={featured} />}
        >
          {rest}
        </StickyHero>
      ) : (
        rest
      )}
    </main>
  );
}
