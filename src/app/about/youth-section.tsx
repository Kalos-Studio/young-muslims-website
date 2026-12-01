import Image, { type StaticImageData } from "next/image";

import { TextReveal } from "@/components/site/text-reveal";
import { cn } from "@/lib/utils";

import brotherBeanie from "../../../design-assets/figma/about/youth/brother-beanie.webp";
import brotherBeard from "../../../design-assets/figma/about/youth/brother-beard.webp";
import brotherCurls from "../../../design-assets/figma/about/youth/brother-curls.webp";
import brotherSide from "../../../design-assets/figma/about/youth/brother-side.webp";
import sisterExpo from "../../../design-assets/figma/about/youth/sister-expo.webp";
import sisterFloralHijab from "../../../design-assets/figma/about/youth/sister-floral-hijab.webp";
import sisterFlowers from "../../../design-assets/figma/about/youth/sister-flowers.webp";
import sisterPinkHijab from "../../../design-assets/figma/about/youth/sister-pink-hijab.webp";
import { YouthMotion } from "./youth-motion";
import styles from "./youth-section.module.css";

type Face = {
  src: StaticImageData;
  alt: string;
  /** How far it drifts towards the cursor, times `--youth-pointer-drift`. */
  depth: number;
  /**
   * Its box per frame (mobile, then `md:` tablet, `xl:` desktop): Figma's
   * render box, from the nearer side (left, right, or the centre with a
   * negative margin), the top faces from the top and the lower ones from
   * the section's foot, so they keep their distance from the text.
   */
  className: string;
};

/* Figma's faces, top to bottom. Tablet and phones show six. */
const FACES: Face[] = [
  {
    src: brotherCurls,
    alt: "A young brother with curly hair and glasses, smiling",
    depth: 0.9,
    className:
      "top-41 left-0 w-35 md:top-24.5 md:w-47.5 xl:top-29.25 xl:left-42.5 xl:w-55.25",
  },
  {
    src: sisterPinkHijab,
    alt: "A sister in a pink hijab, smiling on stage",
    depth: 1.2,
    className:
      "top-9.25 left-1/2 -ml-8.25 w-31.75 md:top-24.5 md:-ml-23 md:w-42.75 xl:top-15.25 xl:-ml-21.75 xl:w-49.75",
  },
  {
    src: brotherSide,
    alt: "A brother with glasses looking to the side, smiling",
    depth: 0.7,
    className:
      "top-50.25 right-7 w-30 md:top-36.25 md:right-6 md:w-40.5 xl:top-41.5 xl:right-15.25 xl:w-47.25",
  },
  {
    src: sisterExpo,
    alt: "A sister in a patterned hijab at a convention",
    /* 42 in on desktop (Figma's 51 less 9): beside the paragraph, she
       clears it, across her cursor drift, down to 1280. */
    depth: 1,
    className:
      "bottom-40.75 left-0 w-30.25 md:bottom-30.5 md:w-40.75 xl:top-121.5 xl:bottom-auto xl:left-10.5 xl:w-47.5",
  },
  {
    src: brotherBeard,
    alt: "A bearded brother with glasses, smiling",
    /* From the centre (Figma's 448 right of it), not the edge: beside the
       paragraph, he keeps his 1440 distance from it down to 1280. */
    depth: 0.8,
    className: "hidden xl:block xl:top-127.5 xl:left-1/2 xl:ml-112 xl:w-49.75",
  },
  {
    src: sisterFlowers,
    alt: "A sister in a pink hijab and glasses, smiling among flowers",
    depth: 1.1,
    className: "hidden xl:block xl:bottom-19.5 xl:left-27.5 xl:w-42.5",
  },
  {
    src: sisterFloralHijab,
    alt: "A sister in a floral red hijab and glasses, smiling",
    depth: 0.75,
    className:
      "bottom-7 left-1/2 -ml-8.25 w-31.5 md:bottom-21.25 md:-ml-24.5 md:w-42.75 xl:bottom-26.25 xl:-ml-32.75 xl:w-49.75",
  },
  {
    src: brotherBeanie,
    alt: "A brother in a grey NY beanie, smiling",
    depth: 1.05,
    className:
      "bottom-40.75 right-3.25 w-34 md:bottom-30.25 md:right-4 md:w-46 xl:bottom-15.25 xl:right-48.75 xl:w-53.5",
  },
];

/* Shown 126-221 wide. */
const SIZES = "(width >= 80rem) 225px, (width >= 48rem) 190px, 140px";

/**
 * The About page's "Built by the youth. Run by the youth." section, under
 * Mission & Vision (Figma 529:233, tablet 595:1993, mobile 596:2662;
 * DESIGN-SYSTEM.md, "About built by the youth").
 *
 * On Warm Snow (the redesign dropped the pale background shape): the
 * heading and the NeighborNet model's three paragraphs centred
 * (TextReveal); eight portraits in organic shapes around them (six on
 * tablet and phones, as in Figma), each growing in as it enters view and,
 * with a fine pointer, trailing the cursor (YouthMotion, the only client
 * part).
 *
 * The faces are placed in the centred 1440 column from desktop (full width
 * below), at the frames' places: the top ones from the section's top, the
 * lower ones from its foot, so they keep their distance from the text.
 * The section clips sideways only.
 */
export function YouthSection() {
  return (
    <section
      aria-labelledby="youth-heading"
      className="relative overflow-x-clip text-brand-obsidian"
    >
      <YouthMotion />
      <div className="pointer-events-none absolute inset-y-0 right-0 left-0 mx-auto max-w-360">
        {FACES.map((face) => (
          <div
            key={face.alt}
            data-youth="face"
            data-depth={face.depth}
            className={cn("absolute", styles.pointer, face.className)}
          >
            <Image
              data-youth="face-art"
              src={face.src}
              alt={face.alt}
              sizes={SIZES}
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>
      <div className="relative mx-auto max-w-360 px-8 pt-89.25 pb-81 text-center md:px-16 md:pt-96.25 md:pb-96 xl:px-20 xl:pt-100.75 xl:pb-97.5">
        <TextReveal className="mx-auto max-w-196">
          <h2
            id="youth-heading"
            className="text-mobile-section font-extrabold md:text-landing-section"
          >
            Built by the youth. Run by the youth.
          </h2>
          <p className="mt-4 text-body font-medium md:text-article-title xl:text-landing-copy">
            At the heart of Young Muslims is the NeighborNet. A local group of
            brothers or sisters who meet every week to build real friendships
            rooted in Deen. There are 200+ of them across the country, and every
            single one is led by young people themselves.
          </p>
          <p className="mt-5 text-body font-medium md:mt-5.5 md:text-article-title xl:mt-6 xl:text-landing-copy">
            That’s not a detail, it’s the whole model. The halaqas, the events,
            the mentorship, the leadership: all of it is run end to end by the
            youth, for the youth. A teenager won’t always open up to a lecture
            from across a generational gap. But to someone their own age, who’s
            walked the same path? That’s where the real growth happens.
          </p>
          <p className="mt-5 text-body font-medium md:mt-5.5 md:text-article-title xl:mt-6 xl:text-landing-copy">
            It’s why Young Muslims works. And it’s why the young people who come
            through it don’t just belong — they lead.
          </p>
        </TextReveal>
      </div>
    </section>
  );
}
