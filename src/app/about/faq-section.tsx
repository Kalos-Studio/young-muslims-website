import Link from "next/link";
import { Fragment } from "react";

import { Accordion } from "@/components/site/accordion";
import { CenteredSticky } from "@/components/site/centered-sticky";
import { JsonLd } from "@/components/site/json-ld";
import { ScrollDrift } from "@/components/site/scroll-drift";
import { TextReveal } from "@/components/site/text-reveal";
import { textRevealUnit } from "@/components/site/text-reveal-unit";
import { StandardButton } from "@/components/ui/standard-button";

/*
 * The pale background shape (Figma 608:3874, mirrored; vendored as
 * design-assets/figma/about/faq/shape.svg). Figma fills it #F9F3ED, which
 * has no token; like the youth section's shape it uses Landing Pale.
 */
const SHAPE =
  "M390.472 1151.6C472.77 1146.76 555.31 1163.47 629.137 1200.19C818.423 1294.39 1044.42 1255 1186.43 1057.89C1238.39 985.813 1308.74 930.523 1390.88 896.784C1750.33 749.074 1654.8 102.055 1056.36 117.391C975.517 119.49 896.688 101.006 825.04 63.5539C81.1263 -324.851 -363.931 1195.76 390.472 1151.6Z";

/** A run of an answer: text, or a link (an internal path or a mailto). */
type AnswerRun = string | { label: string; href: string };

const EXPANSION_EMAIL = {
  label: "expansion@ymsite.com",
  href: "mailto:expansion@ymsite.com",
};

/*
 * The questions and answers, each answer a list of paragraphs, drawn from
 * YM's "YM as a Service" handbook (Project Postman, 2026) and centred on how
 * YM differs from a masjid youth group. YM is never itself called a youth
 * group: its local gatherings are NeighborNets. Every answer opens with a
 * direct reply, so a search engine can quote it on its own.
 */
const QUESTIONS: { question: string; answer: AnswerRun[][] }[] = [
  {
    question: "What is Young Muslims (YM)?",
    answer: [
      [
        "Young Muslims (YM) is a national organization that empowers Muslim youth through companionship, mentorship, education, and service, all for the pleasure of Allah (SWT). Brothers and sisters ages 13 to 25 meet every week in local NeighborNets, more than 200 of them across the country.",
      ],
    ],
  },
  {
    question: "How is YM different from a masjid youth group?",
    answer: [
      [
        "A masjid youth group usually serves one community and runs under its masjid. YM is an independent, youth-led national organization. Its NeighborNets meet every week, rain or shine, and share one mission, one structure, and one network.",
      ],
      [
        "The goal is bigger than a good program, too. YM develops young people who practice their deen, lead others, and keep serving Islam long after they’ve aged out.",
      ],
    ],
  },
  {
    question: "Is a NeighborNet part of a masjid?",
    answer: [
      [
        "No. NeighborNets are independent and don’t have to be affiliated with a masjid, but they work closely with them. Many meet at or near one, build relationships with its imam and board, and encourage their members to pray there all week.",
      ],
      ["Bringing youth to the masjid is at the heart of what we do."],
    ],
  },
  {
    question: "Our masjid already has a youth group. Why have a NeighborNet?",
    answer: [
      [
        "Because the two can strengthen each other. A NeighborNet adds a consistent weekly hangout, mentorship from peers, and a national network of leaders, retreats, and conferences. It can also reach youth who don’t come to masjid programs yet.",
      ],
      [
        "Every community is different, so we start by learning what yours needs. Sometimes the best fit is working with the group you already have, or meeting on a different day.",
      ],
    ],
  },
  {
    question: "What happens at a NeighborNet?",
    answer: [
      [
        "A NeighborNet is a weekly hangout built around an activity, a halaqa, salah, and often food. One week it’s basketball and ice cream. Another, it’s board games or crafts.",
      ],
      [
        "It’s something you come to for its own sake, not an add-on to Jummah or Sunday school. And invitations are personal: expect a call from a friend, not just a flyer.",
      ],
    ],
  },
  {
    question: "How is a YM halaqa different from a masjid halaqa or khutbah?",
    answer: [
      [
        "A YM halaqa is a conversation, not a lecture. It’s a short reminder led by someone your age, where everyone can share their own reflections and stories.",
      ],
      [
        "Topics are meant to raise your iman and speak to real life, like the stories of the Prophets, the Akhirah, or dealing with addiction. For detailed fiqh questions, we point you to scholars.",
      ],
    ],
  },
  {
    question: "Who runs a NeighborNet?",
    answer: [
      [
        "Youth do. Each NeighborNet is led by a coordinator and a small core team who plan the week, give halaqas, and look out for their members. YM leaders age out at 26, so every team is always raising the next one.",
      ],
      [
        "They aren’t on their own. Leaders learn in a weekly study circle with a murabbi, a mentor such as a local scholar or former YM leader, and have regional and national leadership behind them.",
      ],
    ],
  },
  {
    question: "What does YM offer beyond the weekly meetup?",
    answer: [
      [
        "Mentorship and personal growth. A few hours a week can open the door to change, and the friendships outside of NeighborNet are what carry it forward.",
      ],
      [
        "Members can grow into planning events, giving halaqas, and leading. Leaders follow a personal development plan covering their five daily prayers, Qur’an, adhkar, and reading. There are also retreats, conferences, and service projects.",
      ],
    ],
  },
  {
    question: "Does YM follow a particular group within Islam?",
    answer: [
      [
        "YM is rooted in Ahl as-Sunnah wal-Jama’ah and doesn’t divide itself into groups within it. Our focus is on what brings us together: the five pillars, good character, and serving our communities.",
      ],
      [
        "You don’t need to have it all figured out to come. Wherever you are in your deen, you’re welcome.",
      ],
    ],
  },
  {
    question: "Who can join, and does it cost anything?",
    answer: [
      [
        "Any Muslim between 13 and 25 can join, and there are no membership fees. Brothers and sisters have separate NeighborNets.",
      ],
      [
        "If food or an activity costs money and that’s a concern, tell your NeighborNet’s coordinator. Cost should never keep you from coming.",
      ],
    ],
  },
  {
    question: "Where is Young Muslims?",
    answer: [
      [
        "Young Muslims has more than 200 NeighborNets across the United States, organized into official sub-regions:",
      ],
      [
        "Northeast and Mid-Atlantic: New Jersey (North, Central, and South), New York (East and West), Connecticut, Massachusetts and Rhode Island, Pennsylvania, and the DMV (DC, Maryland, and Virginia).",
      ],
      ["Southeast: Georgia and Florida."],
      ["Texas: Dallas (East and West) and Houston."],
      ["Midwest: Chicago."],
      [
        "We’re also growing in places like California, Kentucky, and Minnesota. ",
        { label: "See every NeighborNet on the map", href: "/neighbornets" },
        ".",
      ],
    ],
  },
  {
    question: "How do I find or start a NeighborNet?",
    answer: [
      [
        "Search your city or state on our map to ",
        { label: "find a NeighborNet near you", href: "/neighbornets" },
        ".",
      ],
      [
        "Nothing close by? Email ",
        EXPANSION_EMAIL,
        ". Our expansion team will help you understand your community’s needs, plan your first gathering, and build a team.",
      ],
    ],
  },
];

/** The same questions and answers as structured data, in plain text. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QUESTIONS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer
        .map((runs) =>
          runs
            .map((run) => (typeof run === "string" ? run : run.label))
            .join(""),
        )
        .join(" "),
    },
  })),
};

const LINK =
  "font-extrabold underline outline-none focus-visible:ring-2 focus-visible:ring-brand-obsidian focus-visible:ring-offset-2 focus-visible:ring-offset-brand-warm-snow";

function AnswerLink({ label, href }: { label: string; href: string }) {
  return href.startsWith("/") ? (
    <Link href={href} className={LINK}>
      {label}
    </Link>
  ) : (
    <a href={href} className={LINK}>
      {label}
    </a>
  );
}

/**
 * The About page's FAQ, after the partners (Figma 608:3743;
 * DESIGN-SYSTEM.md, "About FAQ"), `#faq` (the Contact page links here).
 *
 * Two columns from tablet: on the left the heading, a line and a "Contact
 * us" button (TextReveal); on the right the
 * accordions, all closed at first, with dividers between. The left column
 * is `position: sticky` (never fixed: the footer's Easter egg transforms
 * the page) at the viewport's vertical centre (CenteredSticky, as the
 * Contact "Get in touch" copy), so it stays beside the questions as the
 * reader scrolls through the open ones, released as the list ends. Phones
 * stack the two, with nothing pinned.
 *
 * Behind the left column, a pale organic shape belongs to the section, not
 * the pinned copy: it starts at Figma's place (149 below the heading's top)
 * and drifts with the section's scroll (ScrollDrift,
 * `--about-faq-shape-drift`), lagging it slightly, so the copy pins over a
 * background that keeps moving. Static under reduced motion.
 */
export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 overflow-clip bg-brand-warm-snow text-brand-obsidian md:scroll-mt-24.25"
    >
      <JsonLd data={faqJsonLd} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-360"
      >
        <ScrollDrift
          token="--about-faq-shape-drift"
          fallback={96}
          className="absolute top-51.25 -left-177.75 h-312.25 w-400.25 will-change-transform md:top-57.25 md:-left-169.75 xl:-left-165.75"
        >
          <svg
            viewBox="0 0 1601 1249"
            className="size-full -scale-x-100 fill-landing-pale"
          >
            <path d={SHAPE} />
          </svg>
        </ScrollDrift>
      </div>
      <div className="relative mx-auto flex max-w-360 flex-col gap-12 px-8 pt-14 pb-20 md:grid md:grid-cols-2 md:items-start md:gap-8 md:px-16 md:pt-20 xl:px-20">
        <CenteredSticky media="(width >= 48rem)" className="relative md:sticky">
          <TextReveal className="relative">
            <h2
              id="faq-heading"
              className="text-mobile-section font-extrabold md:text-landing-section"
            >
              Frequently asked questions.
            </h2>
            <p className="mt-4 text-body font-medium md:text-article-title xl:text-landing-copy">
              Have a question about a topic not listed here?
            </p>
            <StandardButton
              href="/contact"
              label="Contact us"
              {...textRevealUnit}
              className="mt-8"
            />
          </TextReveal>
        </CenteredSticky>
        <div className="relative flex flex-col gap-10 text-body md:text-article-title xl:text-landing-copy">
          {QUESTIONS.map(({ question, answer }, index) => (
            <Fragment key={question}>
              {index > 0 && <div aria-hidden className="h-px bg-border" />}
              <Accordion title={question} defaultOpen={false}>
                <div className="flex flex-col gap-5 md:gap-5.5 xl:gap-6">
                  {answer.map((runs, paragraph) => (
                    <p key={paragraph}>
                      {runs.map((run, i) =>
                        typeof run === "string" ? (
                          run
                        ) : (
                          <AnswerLink key={i} {...run} />
                        ),
                      )}
                    </p>
                  ))}
                </div>
              </Accordion>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
