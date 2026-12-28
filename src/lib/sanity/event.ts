import type { PortableTextBlock } from "@portabletext/react";
import { sanityDataset, sanityProjectId } from "./config";

type EventPage = {
  title?: string;
  details?: PortableTextBlock[];
  photoSize?: "small" | "medium" | "full";
  description?: string;
  photo?: { url: string; width: number; height: number; alt?: string };
  deadline?: string;
  closed?: boolean;
  closedMessage?: string;
  formUrl?: string;
};

export async function getEvent(id: string): Promise<EventPage | null> {
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(id)) return null;
  const url = new URL(
    `https://${sanityProjectId}.api.sanity.io/v2026-02-01/data/query/${sanityDataset}`,
  );
  url.searchParams.set("perspective", "published");
  url.searchParams.set("$id", JSON.stringify(id));
  url.searchParams.set(
    "query",
    `*[_type=="eventPage" && (_id==$id || slug.current==$id)]
    | order((_id == $id) desc, _createdAt asc)[0]{
 title,details,description,photoSize,deadline,closed,closedMessage,formUrl,
 photo{alt,"url":asset->url,"width":asset->metadata.dimensions.width,"height":asset->metadata.dimensions.height}
 }`,
  );
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok)
    throw new Error(`Unable to load event (${response.status})`);
  const { result } = await response.json();
  return result ?? null;
}
