export function registrationLink(
  event: { formUrl?: string; deadline?: string; closed?: boolean },
  now = Date.now(),
) {
  if (!event.formUrl) return null;
  const deadline = event.deadline == null ? null : Date.parse(event.deadline);
  if (
    event.closed ||
    (deadline !== null && (!Number.isFinite(deadline) || deadline <= now))
  )
    return null;
  const match =
    /^https:\/\/docs\.google\.com\/forms\/d\/e\/([\w-]+)\/viewform(?:[?#].*)?$/.exec(
      event.formUrl,
    );
  return match
    ? {
        url: `https://docs.google.com/forms/d/e/${match[1]}/viewform`,
        deadline,
      }
    : null;
}
