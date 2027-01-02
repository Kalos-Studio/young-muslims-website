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

const FIND_A_NEIGHBORNET = {
  label: "Find a NeighborNet near you",
  href: "/neighbornets",
};
const EXPANSION_EMAIL = {
  label: "expansion@ymsite.com",
  href: "mailto:expansion@ymsite.com",
};

/*
 * The questions and answers, each answer a list of paragraphs. Questions are
 * worded the way people search for them, and every answer opens with a direct
 * reply, so a search engine can quote it on its own. "How do I make Muslim
 * friends?" to "How do young Muslims become leaders?" answer the issues youth
 * and organizers raised most when YM surveyed them.
 */
const QUESTIONS: { question: string; answer: AnswerRun[][] }[] = [
  {
    question: "What is Young Muslims (YM)?",
    answer: [
      [
        "Young Muslims (YM) is a national Muslim youth organization, run by youth for youth since 1995. Brothers and sisters ages 13 to 25 meet in local weekly groups called NeighborNets to build friendships, learn about Islam, and serve their communities.",
      ],
      [
        "There are more than 200 NeighborNets across 26 states, along with retreats, conferences, and events.",
      ],
    ],
  },
  {
    question: "What happens at a NeighborNet?",
    answer: [
      [
        "A NeighborNet is a weekly hangout with other Muslims your age. Expect good company, food, and sports or games, and often a halaqa: a relaxed talk about Islam and what’s going on in your life.",
      ],
      [
        "It’s led by youth, and it’s not a class. Come once and see how it feels.",
      ],
    ],
  },
  {
    question: "How do I find a Muslim youth group near me?",
    answer: [
      [
        "Search your city or state on our NeighborNet map to see where Young Muslims meets near you. Brothers and sisters have separate groups, and both are on the map.",
      ],
      [
        FIND_A_NEIGHBORNET,
        ". Nothing close by? Email ",
        EXPANSION_EMAIL,
        " and we’ll help you start one.",
      ],
    ],
  },
  {
    question: "Who can join Young Muslims, and does it cost anything?",
    answer: [
      [
        "Any Muslim between 13 and 25 can join, and there are no membership fees. YM has a Brothers wing and a Sisters wing, and local gatherings are not mixed.",
      ],
    ],
  },
  {
    question: "Do I need to know a lot about Islam to join?",
    answer: [
      [
        "No. You’re welcome wherever you are in your deen, whether you grew up in the masjid or are just starting to ask questions. Nobody has it all figured out, and learning together is the point.",
      ],
    ],
  },
  {
    question: "How do I make Muslim friends?",
    answer: [
      [
        "Go where Muslims your age meet regularly, and keep going back. Friendships come from seeing the same people every week, so a weekly group, your MSA, or volunteering at your masjid will do more than a one-time event.",
      ],
      [
        "If you’ve felt left out or disconnected from your community, you’re not the only one. It’s one of the biggest issues young Muslims tell us about, and it’s why NeighborNets meet every week. ",
        FIND_A_NEIGHBORNET,
        ".",
      ],
    ],
  },
  {
    question: "How can I be confident in my Muslim identity?",
    answer: [
      [
        "Confidence grows when you understand what you believe and have people beside you who live it too. Learn the why behind your deen, ask your questions out loud, and spend time with friends who make being Muslim feel normal.",
      ],
      [
        "A NeighborNet gives you both: a place to talk honestly about school, work, and faith, and people who get it.",
      ],
    ],
  },
  {
    question: "How do I balance deen and dunya?",
    answer: [
      [
        "Start with your five daily prayers and plan school, work, and friends around them. Then add one small habit at a time, like a page of Qur’an a day, and keep it steady. The Prophet ﷺ taught that the deeds most beloved to Allah are the most consistent, even if they are small.",
      ],
      [
        "It’s easier with company. Friends who pray, study, and have fun the halal way make it simpler to say no to everything else.",
      ],
    ],
  },
  {
    question: "How do I break phone addiction or other bad habits?",
    answer: [
      [
        "Be honest about the habit, make it harder to reach, and replace it with something better. Keep your phone out of your bedroom, set app limits, fill the time you usually slip with people or a sport, and tell one person you trust so you’re not fighting it alone.",
      ],
      [
        "If you slip, make tawbah and start again. Struggling doesn’t make you a bad Muslim. If a habit is taking over your life, talk to a parent, an imam, or a counselor.",
      ],
    ],
  },
  {
    question: "How do young Muslims become leaders?",
    answer: [
      [
        "By being trusted with something real. In YM, youth lead halaqas, organize events, and mentor someone younger, often for the first time, with room to try, stumble, and grow.",
      ],
      [
        "You don’t need experience or a title. Show up consistently, then ask your NeighborNet how you can help.",
      ],
    ],
  },
  {
    question: "How do I start a Muslim youth group?",
    answer: [
      [
        "Email ",
        EXPANSION_EMAIL,
        " and our expansion team will connect you with nearby leadership and the resources to start a NeighborNet. It doesn’t take long to begin. We just ask that founders take keeping it going seriously.",
      ],
      [
        "You don’t have to be affiliated with a masjid. Some NeighborNets are their masjid’s official youth group, and others meet wherever works best for them.",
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
