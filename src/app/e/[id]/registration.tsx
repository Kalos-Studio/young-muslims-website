"use client";
import { useEffect, useState } from "react";

export function Registration({
  link,
  message,
}: {
  link: { url: string; deadline: number | null } | null;
  message?: string;
}) {
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    const deadline = link?.deadline;
    if (deadline == null) return;
    let timer: number;
    const check = () => {
      window.clearTimeout(timer);
      const remaining = deadline - Date.now();
      if (remaining <= 0) setExpired(true);
      else timer = window.setTimeout(check, Math.min(remaining, 2147483647));
    };

    check();
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [link]);
  if (!link || expired)
    return (
      <section role="status" className="rounded-2xl bg-muted p-8">
        <h2 className="text-card-title font-semibold">
          Registration is closed
        </h2>
        <p className="mt-4 whitespace-pre-line">
          {message || "Registration for this event has ended."}
        </p>
      </section>
    );
  return (
    <section>
      <h2 className="text-mobile-section font-extrabold md:text-section">
        Register
      </h2>
      <a
        href={link.url}
        target="_blank"
        rel="noreferrer"
        className="my-4 inline-block font-semibold underline underline-offset-4"
      >
        Open form in a new tab
      </a>
      <iframe
        title="Event registration"
        className="h-screen w-full"
        src={link.url + "?embedded=true"}
        referrerPolicy="no-referrer"
      />
    </section>
  );
}
