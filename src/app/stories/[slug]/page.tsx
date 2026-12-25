import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { StoryPage } from "../story-page";
import { getStoryContent } from "@/lib/sanity/stories";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

/** Sentence case for the headline in the page title. */
function sentence(text: string) {
  return text
    .toLowerCase()
    .replace(
      /(^|[.!?]\s+)(\p{L})/gu,
      (_, gap, letter) => gap + letter.toUpperCase(),
    );
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { stories } = await getStoryContent();
  const story = stories.get(slug);
  if (!story) return { title: "Story not found" };
  if (story.previewOnly)
    return {
      title: story.name,
      description: story.quote,
      alternates: { canonical: `/stories/${slug}` },
      robots: { index: false, follow: true },
    };
  if (story.placeholder)
    return {
      title: `${story.name}: Story coming soon`,
      description: "This member’s Young Muslims story is coming soon.",
      alternates: { canonical: `/stories/${slug}` },
      robots: { index: false, follow: true },
    };
  const headline = story.headline.join(" ");
  return {
    title: `${story.name}: ${headline === headline.toUpperCase() ? sentence(headline) : headline}`,
    description: story.quote,
    alternates: { canonical: `/stories/${slug}` },
  };
}

export default async function Page({ params }: StoryPageProps) {
  const { slug } = await params;
  const { stories } = await getStoryContent();
  const story = stories.get(slug);
  if (!story) notFound();
  return <StoryPage story={story} />;
}
