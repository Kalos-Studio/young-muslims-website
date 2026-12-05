import type { StaticImageData } from "next/image";

import shaheerIqbal from "../../../design-assets/figma/about/shura/shaheer-iqbal.jpg";
import muneebSyed from "../../../design-assets/figma/stories/alumni/muneeb-syed.jpg";
import zaidKhan from "../../../design-assets/figma/about/shura/zaid-khan.jpg";
import ibraheemMir from "../../../design-assets/figma/about/shura/ibraheem-mir.jpg";
import johaerJilani from "../../../design-assets/figma/about/shura/johaer-jilani.jpg";
import rayyanHasan from "../../../design-assets/figma/about/shura/rayyan-hasan.jpg";
import farhanAli from "../../../design-assets/figma/about/shura/farhan-ali.jpg";
import moazAteya from "../../../design-assets/figma/about/shura/moaz-ateya.jpg";
import tauseefSiddique from "../../../design-assets/figma/about/shura/tauseef-siddique.jpg";
import aishaAbouganba from "../../../design-assets/photos/sisters-leadership/aisha-abouganba.jpg";
import duaaAli from "../../../design-assets/photos/sisters-leadership/duaa-ali.jpg";
import aleezaBhatti from "../../../design-assets/figma/about/shura/aleeza-bhatti.jpg";
import ayraIslam from "../../../design-assets/photos/sisters-leadership/ayra-islam.jpg";
import imanVirani from "../../../design-assets/photos/sisters-leadership/iman-virani.jpg";
import daniaAli from "../../../design-assets/photos/sisters-leadership/dania-ali.jpg";
import sarahSiddiqui from "../../../design-assets/figma/about/shura/sarah-siddiqui.jpg";
import aminahSyed from "../../../design-assets/photos/sisters-leadership/aminah-syed.jpg";
import mariamMohtisham from "../../../design-assets/photos/sisters-leadership/mariam-mohtisham.jpg";
import sunbulShaikh from "../../../design-assets/photos/sisters-leadership/sunbul-shaikh.jpg";
import thameenaSheikh from "../../../design-assets/photos/sisters-leadership/thameena-sheikh.jpg";

/**
 * A member of the National Shura, on the About page's "The Young Muslims
 * team." cards (Figma 542:174; DESIGN-SYSTEM.md, "About Shura"). Real
 * content, verbatim from Figma.
 */
export type ShuraMember = {
  name: string;
  /** Their roles, under their name. */
  role: string;
  /** Their NeighborNet, on the card's tag; "-" (Figma's empty tag) shows none. */
  tag: string;
  /**
   * Their photo (scripts/about-shura-assets.mjs), or, until YM sends one,
   * Figma's branded block in Royal or Jade: SWAP for their photo.
   */
  photo: StaticImageData | { placeholder: "royal" | "jade" };
};

/**
 * The Shura, ordered by role seniority, brothers and sisters together:
 * national leadership, then department and function leads, then Tarbiyyah,
 * then Council. The grid shows it row by row, left to right.
 */
export const SHURA: ShuraMember[] = [
  {
    name: "Aqil Farooqui",
    role: "National Coordinator; leads the Shura",
    tag: "New Jersey (Northeast)",
    photo: { placeholder: "royal" },
  },
  {
    name: "Aisha Abouganba",
    role: "National Coordinator",
    tag: "New Jersey",
    photo: aishaAbouganba,
  },
  {
    name: "Shaheer Iqbal",
    role: "Secretary - General and Finance Lead",
    tag: "New Jersey (Northeast)",
    photo: shaheerIqbal,
  },
  {
    name: "Duaa Ali",
    role: "Secretary General",
    tag: "-",
    photo: duaaAli,
  },
  {
    name: "Muneeb Syed",
    role: "Chief of Operations",
    tag: "Connecticut (Northeast)",
    photo: muneebSyed,
  },
  {
    name: "Zaid Khan",
    role: "Fundraising Lead; Shura rep for Conferences, Safety & Compliance, and IT",
    tag: "New York (Northeast)",
    photo: zaidKhan,
  },
  {
    name: "Iman Virani",
    role: "Fundraising; National Shura",
    tag: "New York",
    photo: imanVirani,
  },
  {
    name: "Ammar Siddiqui",
    role: "Head of the Societal Impact Department; Alumni Relations representative",
    tag: "Chicago (Midwest)",
    photo: { placeholder: "royal" },
  },
  {
    name: "Ibraheem Mir",
    role: "Civic Engagement Lead and Vision 2030 Societal Impact Lead",
    tag: "Georgia (Northeast)",
    photo: ibraheemMir,
  },
  {
    name: "Dania Ali",
    role: "Societal Impact; National Shura",
    tag: "New Jersey",
    photo: daniaAli,
  },
  {
    name: "Sarah Siddiqui",
    role: "Societal Impact; National Shura",
    tag: "Texas",
    photo: sarahSiddiqui,
  },
  {
    name: "Johaer Jilani",
    role: "Expansion and Outreach Lead; Vision 2030 Diversity Lead",
    tag: "DMV (Northeast)",
    photo: johaerJilani,
  },
  {
    name: "Sunbul Shaikh",
    role: "Expansion; National Shura",
    tag: "New York",
    photo: sunbulShaikh,
  },
  {
    name: "Imaad Khan",
    role: "Safety & Compliance Lead; Finance department rep; on the Council; Midwest Liaison; Vision 2030 Sustainability Lead",
    tag: "Chicago (Midwest)",
    photo: { placeholder: "royal" },
  },
  {
    name: "Aleeza Bhatti",
    role: "IT, Safety & Compliance; National Shura",
    tag: "Washington",
    photo: aleezaBhatti,
  },
  {
    name: "Aminah Syed",
    role: "Marketing, YMC; National Shura",
    tag: "New York",
    photo: aminahSyed,
  },
  {
    name: "Ayra Islam",
    role: "Professional Dev, Retreats; National Shura",
    tag: "Virginia",
    photo: ayraIslam,
  },
  {
    name: "Moaz Ateya",
    role: "Tarbiyyah rep for leadership development; League Coordinator; Vision 2030 Tarbiyyah Lead",
    tag: "Houston (South)",
    photo: moazAteya,
  },
  {
    name: "Rayyan Hasan",
    role: "Tarbiyyah rep for programming, research and scholarships",
    tag: "Houston (South)",
    photo: rayyanHasan,
  },
  {
    name: "Farhan Ali",
    role: "Tarbiyyah rep for study circles and murabbi development; YMLC Lead; Marketing/Merch department representative",
    tag: "Dallas (South)",
    photo: farhanAli,
  },
  {
    name: "Mariam Mohtisham",
    role: "Tarbiyyah; National Shura",
    tag: "Florida",
    photo: mariamMohtisham,
  },
  {
    name: "Thameena Shaik",
    role: "Tarbiyyah; National Shura",
    tag: "Texas",
    photo: thameenaSheikh,
  },
  {
    name: "Tauseef Siddique",
    role: "Council Coordinator, Cloud Lead, and Quality Control representative",
    tag: "New Jersey (Northeast)",
    photo: tauseefSiddique,
  },
];
