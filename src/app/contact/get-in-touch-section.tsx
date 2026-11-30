import { CenteredSticky } from "@/components/site/centered-sticky";
import { TextReveal } from "@/components/site/text-reveal";

import { ContactForm } from "./contact-form";

/**
 * "Get in touch with us." (Figma 479:56, tablet 711:1864, mobile 711:2275):
 * the heading and its line, and the contact form (ContactForm: Aqib's
 * Resend form, restyled to the frames).
 *
 * On desktop two columns: the copy on the left (624 wide) and the form on
 * the right (546 wide, 46 in from its column and 32 short of the edge, as
 * Figma places it). The copy pins at the viewport's vertical centre
 * (CenteredSticky, the landing all-about copy's treatment) as the form
 * scrolls past, released as the section ends. Tablet and phones stack the two (the frames
 * do), with nothing pinned.
 */
export function GetInTouchSection() {
  return (
    <section
      aria-labelledby="get-in-touch-heading"
      className="text-brand-obsidian"
    >
      <div className="mx-auto flex max-w-360 flex-col gap-12 px-8 pt-14 pb-20 md:px-16 md:pt-16 md:pb-24 xl:grid xl:grid-cols-2 xl:items-start xl:gap-8 xl:px-20 xl:pt-20 xl:pb-28">
        <CenteredSticky
          media="(width >= 80rem)"
          className="md:max-w-156 xl:sticky"
        >
          <TextReveal>
            <h2
              id="get-in-touch-heading"
              className="text-mobile-section font-extrabold md:text-tablet-section xl:text-landing-section"
            >
              Get in touch with us.
            </h2>
            <p className="mt-4 text-body font-medium md:text-article-title xl:text-landing-copy">
              Want to learn more about Young Muslims, NeighborNets or have a
              question about the movement? Reach out to either side at Young
              Muslims via email.
            </p>
          </TextReveal>
        </CenteredSticky>
        <div className="xl:pr-8 xl:pl-11.5">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
