import Image from "next/image";

import { ScrollDrift } from "@/components/site/scroll-drift";
import { TextReveal } from "@/components/site/text-reveal";
import { textRevealUnit } from "@/components/site/text-reveal-unit";
import { StandardButton } from "@/components/ui/standard-button";
import { cn } from "@/lib/utils";

import group from "../../../design-assets/figma/about/mission/group.webp";
import { MissionVisionMotion } from "./mission-vision-motion";
import styles from "./mission-vision-section.module.css";

/* YM's official mission and vision, verbatim. */
const ROWS = [
  {
    id: "mission-heading",
    label: "Our mission",
    text: "Young Muslims seeks the pleasure of Allah (SWT) by empowering Muslim youth through companionship, mentorship, education, and service.",
    cta: { label: "Support us", href: "/support" },
  },
  {
    id: "vision-heading",
    label: "Our vision",
    text: "American Muslim youth, collectively contributing to the betterment of society — with God-consciousness and a firm understanding of their Muslim identity.",
    cta: { label: "Our stories", href: "/stories" },
  },
] as const;

/*
 * The two background shapes (Figma 717:2343 / 717:2344 and their tablet and
 * mobile copies): one organic blob, the bigger in About Mission Shape, the
 * smaller over it in its brighter tint, behind the photo. Each is placed
 * from the photo's top left, so they keep their place round it (the
 * frames' offsets: desktop -195, -130 and -32, 28; tablet -147, -99 and
 * -23, 22; mobile -178, -171 and -61, -58), behind everything in the
 * section (which isolates them), under the text as in Figma. Each drifts
 * clearly with the scroll (its own ScrollDrift token), the brighter one
 * further.
 */
const BLOB =
  "M 1068.3671392042688 749.4383515184298 C 1013.640705592907 798.3719133188168 949.8643433780313 849.1157727652845 938.8704653350735 924.1753950515114 C 936.7445772583611 964.7220692924037 930.6704005184946 1015.8277929933688 897.2635883081739 1041.1091287143695 C 846.6674517010603 1079.3629882129999 784.4092082977295 1025.2403778466173 734.2989899822485 1013.5349378494409 C 674.774122986838 999.6573553108178 610.2078617666368 1004.3636856140038 554.3881162364163 1028.8606364582292 C 520.009470832682 1043.9449654143457 489.33604519983686 1065.72660446167 455.7470115114966 1082.3193666500786 C 422.1579778231564 1098.9121288384872 383.4669291921123 1110.3761259549724 346.5372169946213 1102.411599936196 C 281.5457802353618 1088.4736800346132 273.28514046386766 1015.3449829851096 249.29297523855047 966.1700717328837 C 227.79113574934152 922.0634922356652 206.3501542676646 888.2745942292504 162.4961208212784 860.7607786038433 C 108.19486952867834 826.7305328289922 34.45690352003151 801.6302066717666 7.9744108636802595 751.4295610909264 C -11.462280123404625 714.5031252608132 8.764086986256537 675.102804522164 24.73861734889378 640.4691868011182 C 51.82850532739704 581.7006407302027 70.65778065321973 518.04480613611 63.06532302452396 453.3028670240896 C 55.958783263729366 392.66386522652624 -3.991496136626722 288.03901757676 64.34061913178346 242.36366832599091 C 96.04671901631578 221.18526991944725 131.88329217738453 220.46121483031934 241.3968987628307 200.30855075238992 C 268.2438292904435 195.36089077734718 287.92346077916034 180.75919970155906 308.57494580040094 163.68374029287514 C 350.06013393105 129.4121450661851 375.5705611891464 82.83166382640314 413.8972855089609 46.327587011904 C 462.97493126830574 -4.898792897550443 540.8434620794849 -31.92978673087903 643.4934867787583 64.54958004692492 C 674.4099749478967 96.28701107951399 704.779690207722 126.15386181365187 751.1847904478649 133.8167010176296 C 814.4755182711876 144.25505723435276 858.3296771420868 111.4919440586346 917.5508473238841 103.70843012873738 C 1014.5520841711407 91.03759400760785 1011.7577991197785 184.62080608160733 1009.6319110430661 249.3024120391748 C 1005.805312547357 367.7445553666867 1044.3749994028394 466.81850366318184 1091.994893677138 524.0786131349996 C 1161.4203242542587 607.5854628687849 1160.1447705182702 667.3193259437244 1068.427885346695 749.317739078412 L 1068.3671392042688 749.4383515184298 Z";

const SHAPES = [
  {
    fill: "fill-about-mission-shape",
    drift: "--about-mission-shape-drift",
    fallback: 96,
    className:
      "-top-42.75 -left-44.5 w-203.75 md:-top-24.75 md:-left-36.75 md:w-216.75 xl:-top-32.5 xl:-left-48.75 xl:w-285.25",
  },
  {
    fill: "fill-about-mission-shape-bright",
    drift: "--about-mission-shape-bright-drift",
    fallback: 144,
    className:
      "-top-14.5 -left-15.25 w-145.25 md:top-5.5 md:-left-5.75 md:w-154.75 xl:top-7 xl:-left-8 xl:w-203.75",
  },
] as const;

/**
 * The About page's mission and vision, under "A generation to believe in"
 * (Figma 507:402, tablet 717:2363, mobile 717:2397; DESIGN-SYSTEM.md,
 * "About mission and vision"). Landing Cyan: two blocks of Obsidian text,
 * each its label, the statement and its button (the site's StandardButton,
 * revealed whole; each block a TextReveal), and the sisters' group hug, cut
 * out over two organic shapes, standing on the section's foot.
 *
 * Desktop sets the photo on the left (687 wide at most, 9 in, shrinking
 * below 1440 so the text keeps its 568 column, 96 away and 80 from the
 * edge) and the two blocks stacked on the right, 161 from the top and the
 * foot; tablet and phones stack the blocks (the label beside the statement
 * on tablet) above the photo (523 / 412 wide, round the centre). Content
 * caps at 1440; the cyan and the shapes run full width, clipped by the
 * section.
 *
 * Motion: the shapes drift with the scroll (noticeably); with a fine
 * pointer the photo trails the cursor (slightly; MissionVisionMotion).
 */
export function MissionVisionSection() {
  return (
    <section
      aria-label="Our mission and vision"
      className="relative isolate overflow-clip bg-landing-cyan text-brand-obsidian"
    >
      <div className="relative mx-auto flex max-w-360 flex-col px-8 pt-16 md:px-16 xl:flex-row-reverse xl:items-end xl:gap-24 xl:pt-0 xl:pr-20 xl:pl-2.25">
        <div className="flex flex-col gap-20 md:gap-17 xl:w-142 xl:shrink-0 xl:gap-15.75 xl:py-40.25">
          {ROWS.map((row) => (
            <TextReveal key={row.id} className="md:flex md:gap-8 xl:block">
              <h2
                id={row.id}
                className="text-lead font-bold md:w-46 md:shrink-0 md:text-card-title xl:w-auto xl:text-mobile-display"
              >
                {row.label}
              </h2>
              <div className="mt-8 md:mt-0 md:flex-1 xl:mt-8">
                <p className="text-body font-medium md:text-article-title xl:text-landing-copy">
                  {row.text}
                </p>
                <StandardButton
                  href={row.cta.href}
                  label={row.cta.label}
                  {...textRevealUnit}
                  className="mt-8 max-md:w-full"
                />
              </div>
            </TextReveal>
          ))}
        </div>
        <div className="relative mt-30.5 w-103 shrink-0 self-center md:mt-19.75 md:-mb-2 md:-ml-6 md:w-130.75 xl:mt-40.25 xl:mb-0 xl:ml-0 xl:w-auto xl:max-w-171.75 xl:flex-1 xl:self-end">
          {SHAPES.map((shape) => (
            <ScrollDrift
              key={shape.fill}
              token={shape.drift}
              fallback={shape.fallback}
              className={cn(
                "absolute -z-10 max-w-none",
                styles.drift,
                shape.className,
              )}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 1141 1105"
                className={cn("block h-auto w-full", shape.fill)}
              >
                <path d={BLOB} />
              </svg>
            </ScrollDrift>
          ))}
          <div data-mission="photo" className={styles.pointer}>
            <Image
              src={group}
              alt="Four sisters in hijabs wrapped in a group hug, seen from behind"
              sizes="(width >= 80rem) 687px, (width >= 48rem) 523px, 412px"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
      <MissionVisionMotion />
    </section>
  );
}
