import type { Metadata } from "next";

import { ClosingCta } from "@/components/site/closing-cta";
import sistersAtTheLake from "../../../design-assets/figma/neighbornets/2026-page/cta-sisters-lake.jpg";

import { NeighborNetsFinder } from "./map-finder";
import { NeighborNetBranding } from "./neighbornet-branding";
import { NeighborNetExplainer } from "./neighbornet-explainer";
import { NeighborNetInvolvement } from "./neighbornet-involvement";
import { NeighborNetsHero } from "./neighbornets-hero";
import { NeighborNetsMap } from "./neighbornets-map";
import { NeighborNetsMapSearch } from "./neighbornets-map-search";

export const metadata: Metadata = {
  alternates: { canonical: "/neighbornets" },
  title: "Join a NeighborNet",
  description:
    "Find a Young Muslims neighbornet near you: brothers' and sisters' circles across the United States.",
};

export default function NeighborNetsPage() {
  return (
    <main
      data-neighbornets-page
      className="w-full overflow-x-clip bg-brand-warm-snow text-brand-obsidian"
    >
      <NeighborNetsHero>
        {/* The finder (Figma 301:2121, 371:394): the heading and the search
            over the map (Figma's vertical rhythm; the search 60px under the
            heading from md, 32px on phones). The section clips the map's
            hover lens, and the heading's block (Figma's "Top", 334:2) lies
            over it, Warm Snow fading out at its foot, so the zoomed map
            slides under the heading; the section's foot fades the map out
            the same way. The finder joins the search to the map. */}
        <NeighborNetsFinder>
          <section
            aria-labelledby="find-neighbornet-heading"
            className="relative w-full overflow-clip bg-brand-warm-snow pb-16 md:pb-28 xl:pb-48"
          >
            <div className="relative z-10 bg-linear-to-b from-brand-warm-snow from-83% to-transparent">
              <div className="mx-auto w-full max-w-360 px-8 pt-12 pb-12 md:px-16 md:pt-16 xl:px-22.5 xl:pb-20">
                <h2
                  id="find-neighbornet-heading"
                  className="text-mobile-section font-extrabold text-brand-obsidian md:text-landing-section"
                >
                  Find a NeighborNet near you.
                </h2>
                <p className="mt-4 text-body font-medium text-brand-obsidian md:text-landing-copy">
                  Search your city, or select a state to see where Young Muslims
                  meets.
                </p>
                <NeighborNetsMapSearch />
              </div>
            </div>
            {/* Inset a little below desktop so the west coast's paired
                markers (Berkeley's) stay on screen. */}
            <div className="mx-auto mt-4 w-full max-w-360 px-2 xl:mt-8.25 xl:px-0">
              <NeighborNetsMap />
            </div>
            {/* The map's foot, mirroring the heading block's fade: over the
                section's bottom padding (as tall), Warm Snow at the foot fading
                to transparent over its lower part, so a zoomed or flown map
                that runs past the frame fades out instead of meeting the
                section's clip. The clear part above the fade is the hover
                lens's room: a magnified southern state (Texas, hovered from
                Dallas) runs up to 134px past the frame on desktop, 79 at
                768. It starts at the frame's foot, below every marker even
                magnified, and takes no pointer input. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-linear-to-t from-brand-warm-snow to-transparent to-60% md:h-28 md:to-30% xl:h-48"
            />
          </section>
        </NeighborNetsFinder>

        <NeighborNetExplainer />
        <NeighborNetBranding />
        <NeighborNetInvolvement />
        <ClosingCta
          image={sistersAtTheLake}
          alt="Young Muslims sisters gathered for a group photo by a lake, many making peace signs"
        />
      </NeighborNetsHero>
    </main>
  );
}
