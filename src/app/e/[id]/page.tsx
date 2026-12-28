import { ArticleBody } from "../../blog/article-body";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/sanity/event";
import { registrationLink } from "@/lib/event-registration";
import { Registration } from "./registration";

export const metadata: Metadata = {
  title: "Event registration",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();
  const link = registrationLink(event);
  const size =
    event.photoSize === "small"
      ? "w-1/2"
      : event.photoSize === "medium"
        ? "w-3/4"
        : "w-full";
  const hasDetails = event.details?.some((block) =>
    block.children.some(
      (span) => typeof span.text === "string" && span.text.trim(),
    ),
  );
  return (
    <main className="bg-background text-foreground">
      <header
        data-header-hero
        className="bg-foreground px-6 pt-40 pb-12 text-background"
      >
        <h1 className="mx-auto max-w-3xl text-mobile-section font-extrabold text-balance wrap-anywhere md:text-section">
          {event.title || "Event"}
        </h1>
      </header>
      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-12 text-body">
        {event.photo?.url && (
          <Image
            src={event.photo.url}
            width={event.photo.width}
            height={event.photo.height}
            alt={event.photo.alt || ""}
            sizes="(max-width: 768px) 100vw, 768px"
            className={`mx-auto h-auto rounded-2xl ${size}`}
          />
        )}
        {hasDetails && event.details ? (
          <div className="wrap-anywhere">
            <ArticleBody body={event.details} />
          </div>
        ) : (
          event.description && (
            <p className="wrap-anywhere whitespace-pre-line">
              {event.description}
            </p>
          )
        )}
        {(event.formUrl || event.closed) && (
          <Registration
            key={link?.deadline}
            link={link}
            message={event.closedMessage}
          />
        )}
      </div>
    </main>
  );
}
