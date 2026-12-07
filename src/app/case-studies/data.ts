import type { StaticImageData } from "next/image";
import carsifuCover from "@/imports/carsifu-cover.png";
import starwebCover from "@/imports/starweb-cover.png";
import carsifuHero from "@/imports/carsifu-hero.png";
import starwebHero from "@/imports/starweb-hero.png";
import carsifuGallery1 from "@/imports/carsifu-gallery-1.png";
import carsifuGallery2 from "@/imports/carsifu-gallery-2.png";
import carsifuGallery3 from "@/imports/carsifu-gallery-3.png";
import starwebGallery1 from "@/imports/starweb-gallery-1.png";
import starwebGallery2 from "@/imports/starweb-gallery-2.png";
import starwebGallery3 from "@/imports/starweb-gallery-3.png";
import kiranaCover from "@/imports/kirana-cover.png";
import kiranaGallery1 from "@/imports/kirana-gallery-1.png";
import kiranaGallery2 from "@/imports/kirana-gallery-2.png";
import kiranaGallery3 from "@/imports/kirana-gallery-3.png";

export type Highlight = {
  title: string;
  description: string;
};

export type Section = {
  heading: string;
  paragraphs: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  description: string;
  about: string[];
  highlights: Highlight[];
  // Optional extra sections shown after the overview (e.g. "The challenge").
  sections?: Section[];
  role: string;
  duration: string;
  tools: string[];
  year: string;
  tags: string[];
  // Card thumbnail shown on the list and home page.
  // Leave as "" to show a placeholder instead.
  image: string | StaticImageData;
  // Optional hero image at the top of the detail page. Leave as "" for a placeholder.
  heroImage: string | StaticImageData;
  // Add image paths here (e.g. "/case-studies/starcarsifu-1.png") to fill the
  // gallery on the detail page. While empty, placeholders are shown so you know
  // where to drop your own screenshots.
  gallery: (string | StaticImageData)[];
  // Leave as "" when there is no Behance post; the link is then hidden.
  behanceUrl: string;
};

const allCaseStudies: CaseStudy[] = [
  {
    slug: "kirana-media-super-app",
    title: "Kirana Media Super-App",
    client: "Star Media Group",
    description:
      "One mobile app that brings Star Media Group's Malay-language news, radio, TV and video together, with a personalised feed and a media player that keeps playing as you browse.",
    about: [
      "Kirana brings content from Star Media Group's Malay-language brands, including mStar, Majoriti and Suria, into a single app. People can read the news, listen to radio and podcasts, and watch live TV and curated YouTube videos without switching between apps.",
      "I designed the app end to end over 14 weeks, from structuring the content and navigation to the final iOS and Android screens. The app has been delivered.",
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Putting articles, audio and video in one app could easily overwhelm people. The design had to stay simple for a wide range of readers, load quickly, play media smoothly on iOS and Android, and make sharing to social media easy.",
        ],
      },
    ],
    highlights: [
      {
        title: "A home for every format",
        description:
          "Separate tabs for reading, listening and watching (Baca, Dengar, Tonton) give each format its own space, so text, audio and video don't compete on one crowded screen.",
      },
      {
        title: "A player that follows you",
        description:
          "Radio, podcasts and videos keep playing in a mini-player while people carry on browsing, so changing format never stops what they're listening to.",
      },
      {
        title: "My Picks personalisation",
        description:
          "Readers choose the topics they care about, from courts and business to sport and entertainment, and get a 'Pilihan Saya' (My Picks) feed built around them.",
      },
      {
        title: "Recommended across brands",
        description:
          "The home screen mixes recommended stories from mStar, Majoriti and other brands with the latest updates for each format.",
      },
    ],
    role: "UI/UX Designer",
    duration: "14 Weeks",
    tools: ["Adobe XD", "Illustrator", "Photoshop"],
    year: "2021",
    tags: ["Mobile App", "Product Design", "UI/UX"],
    image: kiranaCover,
    heroImage: kiranaCover,
    gallery: [kiranaGallery1, kiranaGallery2, kiranaGallery3],
    behanceUrl: "",
  },
  {
    slug: "starcarsifu-website-redesign",
    title: "StarCarSifu Website Redesign",
    client: "StarCarSifu",
    description:
      "A full redesign of an automotive classifieds platform for buying and selling new and used vehicles, with a streamlined browsing and listing experience.",
    about: [
      "Star Carsifu is a classified website platform that facilitates the sale of both new and used vehicles. Additionally, it provides access to the latest automotive news, including reviews of the most recent cars and motorcycles.",
      "The redesign focused on making car discovery effortless: a clearer path from landing on the site to finding the right vehicle, with the information buyers care about surfaced earlier in the journey.",
    ],
    highlights: [
      {
        title: "Effortless car discovery",
        description:
          "A clearer search and filtering flow so buyers can quickly narrow down by make, model, body type and price range.",
      },
      {
        title: "Scannable listings",
        description:
          "Listing cards surface key specs, condition and pricing up front, making it easy to compare vehicles at a glance.",
      },
      {
        title: "News & reviews hub",
        description:
          "Dedicated space for the latest automotive news and reviews of recent cars and motorcycles to keep users engaged.",
      },
      {
        title: "Buyer decision tools",
        description:
          "Built-in loan calculator and extended-warranty information to support buyers through their decision.",
      },
    ],
    role: "UI/UX Designer",
    duration: "8 Weeks",
    tools: ["Adobe XD", "Figma", "FigJam", "Google Form"],
    year: "2024",
    tags: ["Product Design", "UI/UX", "Web Design"],
    image: carsifuCover,
    heroImage: carsifuCover,
    gallery: [carsifuGallery1, carsifuGallery2, carsifuGallery3],
    behanceUrl: "https://www.behance.net/gallery/212185049/Website-Redesign",
  },
  {
    slug: "star-media-group-web-redesign",
    title: "Star Media Group Web Redesign",
    client: "Star Media Group Berhad (SMG)",
    description:
      "A corporate website redesign for Malaysia's leading integrated media group, unifying its portfolio of brands and surfacing careers, programmes, and investor relations.",
    about: [
      "Star Media Group Berhad (SMG), Malaysia's leading integrated media group, is redesigning its website to better reflect the breadth of the organisation and the way it connects with audiences across multiple touchpoints.",
      "The goal was a single, cohesive home for a multi-brand media group — one that communicates that for Star Media Group, integrated media is more than just communications.",
    ],
    highlights: [
      {
        title: "Unified brand portfolio",
        description:
          "Brings SMG's brands together in one place — The Star, mStar, StarCarSifu, Suria, 988, Kuali and SoBA.",
      },
      {
        title: "Careers & talent",
        description:
          "A clear careers experience with open positions, internship details and application forms.",
      },
      {
        title: "StarTrack programme",
        description:
          "Showcases the StarTrack graduate development programme to attract and inform young talent.",
      },
      {
        title: "Investor relations",
        description:
          "Surfaces investor information including stock price and corporate updates in an accessible layout.",
      },
    ],
    role: "UI/UX Designer",
    duration: "4 Weeks",
    tools: ["Figma", "FigJam", "HTML", "CSS", "Bootstrap"],
    year: "2024",
    tags: ["UI/UX", "Web Design"],
    image: starwebCover,
    heroImage: starwebCover,
    gallery: [starwebGallery1, starwebGallery2, starwebGallery3],
    behanceUrl: "https://www.behance.net/gallery/213353481/Web-Redesign",
  },
];

// Newest first. Studies from the same year keep the order they are listed in.
export const caseStudies: CaseStudy[] = [...allCaseStudies].sort(
  (a, b) => Number(b.year) - Number(a.year)
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
