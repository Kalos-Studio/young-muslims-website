import type { Metadata } from "next";

import { ClosingCta } from "@/components/site/closing-cta";

import ctaDesktop from "../../../design-assets/figma/contact/cta-desktop.jpg";
import ctaMobile from "../../../design-assets/figma/contact/cta-mobile.jpg";
import ctaTablet from "../../../design-assets/figma/contact/cta-tablet.jpg";
import { ContactHero } from "./contact-hero";
import { FindYourWaySection } from "./find-your-way-section";
import { GetInTouchSection } from "./get-in-touch-section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Young Muslims. Find your local chapter, start a NeighborNet, or learn more about getting involved.",
  alternates: { canonical: "/contact" },
};

/**
 * The Contact page (Figma 479:2, tablet 711:1517, mobile 711:1924): the
 * hero (pinned, the page rising over it behind the Contact wave), "Get in
 * touch with us." with the contact form, "Find your way in." and the
 * closing CTA (the brothers' circle in the masjid), then the shared footer.
 */
export default function ContactPage() {
  return (
    <main data-photo-hero-page className="bg-background text-foreground">
      <ContactHero>
        {/* The page slides up over the pinned hero, so it is opaque. It is
            the Warm Snow behind the sections (which have none of their
            own), so "Find your way in."'s background shape can bleed up
            behind "Get in touch" and down behind the closing CTA's wavy
            top as in Figma: isolated, so that shape stacks under every
            section's content (the CTA's photo and foot cover it), and
            clipped, so it never widens the page or runs past the CTA. */}
        <div className="relative isolate overflow-clip bg-background">
          <GetInTouchSection />

          <FindYourWaySection />

          <ClosingCta
            image={ctaDesktop}
            artDirection={{ tablet: ctaTablet, mobile: ctaMobile }}
            // Clear above its wavy top, so "Find your way in."'s shape
            // runs on behind the wave instead of stopping at a hard line.
            overHero
            alt="Young Muslims brothers sitting together in a large circle on the carpet of a masjid"
            getInvolvedHref="/neighbornets"
            supportHref="/support"
          />
        </div>
      </ContactHero>
    </main>
  );
}
