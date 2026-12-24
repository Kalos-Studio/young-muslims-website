import type { Metadata } from "next";

import { sanityImageUrl } from "@/lib/sanity-image";
import { getStoriesPageContent } from "@/lib/sanity-stories-page";
import { getStoryContent } from "@/lib/sanity-stories";
import { ClosingCta } from "@/components/site/closing-cta";

import ctaPhoto from "../../../design-assets/figma/stories/cta-celebrating.webp";
import { AlumniSection } from "./alumni-section";
import { StoriesGallery } from "./stories-gallery";
import { StoriesHero } from "./stories-hero";

export async function generateMetadata(): Promise<Metadata> {
  const { seoTitle, seoDescription } = await getStoriesPageContent();
  return {
    alternates: { canonical: "/stories" },
    title: seoTitle,
    description: seoDescription,
  };
}

export default async function StoriesPage() {
  const [{ gallery, team }, content] = await Promise.all([
    getStoryContent(),
    getStoriesPageContent(),
  ]);
  const { closingImage } = content;
  return (
    <main data-stories-page className="w-full bg-brand-warm-snow">
      <StoriesHero
        heading={content.heroHeading}
        subtitle={content.heroSubtitle}
        photo={content.heroImage}
      >
        {/* The page slides up over the pinned hero, so it is opaque. */}
        <div className="bg-brand-warm-snow">
          {gallery.length > 0 && (
            <StoriesGallery
              people={gallery}
              heading={[
                content.galleryHeadingFirst,
                content.galleryHeadingSecond,
              ]}
              description={content.galleryDescription}
            />
          )}
          {team.length > 0 && (
            <AlumniSection
              alumni={team}
              heading={content.teamHeading}
              description={content.teamDescription}
            />
          )}
          <ClosingCta
            image={
              closingImage ? sanityImageUrl(closingImage, 1920, 1060) : ctaPhoto
            }
            alt={closingImage?.alt ?? "Young Muslims celebrating together"}
          />
        </div>
      </StoriesHero>
    </main>
  );
}
