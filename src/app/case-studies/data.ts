import type { StaticImageData } from "next/image";
import carsifuCover from "@/imports/carsifu-cover.webp";
import starwebCover from "@/imports/starweb-cover.webp";
import carsifuHero from "@/imports/carsifu-hero.webp";
import starwebHero from "@/imports/starweb-hero.webp";
import carsifuGallery1 from "@/imports/carsifu-gallery-1.webp";
import carsifuGallery2 from "@/imports/carsifu-gallery-2.webp";
import carsifuGallery3 from "@/imports/carsifu-gallery-3.webp";
import starwebGallery1 from "@/imports/starweb-gallery-1.webp";
import starwebGallery2 from "@/imports/starweb-gallery-2.webp";
import starwebGallery3 from "@/imports/starweb-gallery-3.webp";
import kiranaCover from "@/imports/kirana-cover.webp";
import carsifuPersonas from "@/imports/carsifu-personas.webp";
import carsifuProcess from "@/imports/carsifu-process.jpg";
import kiranaGallery1 from "@/imports/kirana-gallery-1.webp";
import kiranaGallery2 from "@/imports/kirana-gallery-2.webp";
import kiranaGallery3 from "@/imports/kirana-gallery-3.webp";
import kiranaGallery4 from "@/imports/kirana-gallery-4.png";
import kiranaFormats from "@/imports/kirana-formats.webp";
import kiranaMiniPlayer from "@/imports/kirana-mini-player.webp";
import kiranaTopics from "@/imports/kirana-topics.webp";
import kiranaRecommended from "@/imports/kirana-recommended.webp";
import subscriptionCover from "@/imports/subscription-cover.jpg";
import subscriptionGallery1 from "@/imports/subscription-gallery-1.webp";
import subscriptionGallery2 from "@/imports/subscription-gallery-2.jpg";
import subscriptionGallery3 from "@/imports/subscription-gallery-3.webp";
import subscriptionGallery4 from "@/imports/subscription-gallery-4.webp";
import subscriptionPlans from "@/imports/subscription-plans.webp";
import subscriptionMobilePlans from "@/imports/subscription-mobile-plans.webp";
import subscriptionOtherPlans from "@/imports/subscription-other-plans.webp";
import subscriptionEveryReader from "@/imports/subscription-every-reader.webp";
import subscriptionWelcome from "@/imports/subscription-welcome.webp";
import designSystemCover from "@/imports/design-system-cover.jpg";
import designSystemGallery1 from "@/imports/design-system-gallery-1.webp";
import designSystemGallery2 from "@/imports/design-system-gallery-2.webp";
import designSystemGallery3 from "@/imports/design-system-gallery-3.webp";
import designSystemTwoBrands from "@/imports/design-system-two-brands.webp";
import designSystemBlocks from "@/imports/design-system-blocks.webp";
import designSystemForYou from "@/imports/design-system-for-you.webp";
import starpropertyCover from "@/imports/starproperty-cover.webp";
import starpropertyGallery1 from "@/imports/starproperty-gallery-1.jpg";
import starpropertyGallery2 from "@/imports/starproperty-gallery-2.webp";
import starpropertyGallery3 from "@/imports/starproperty-gallery-3.webp";
import ekuntumCover from "@/imports/ekuntum-cover.webp";
import ekuntumGallery1 from "@/imports/ekuntum-gallery-1.webp";
import ekuntumGallery2 from "@/imports/ekuntum-gallery-2.jpg";
import ekuntumGallery3 from "@/imports/ekuntum-gallery-3.jpg";
import sayurCover from "@/imports/sayur-runtuh-cover.webp";
import sayurGallery1 from "@/imports/sayur-runtuh-gallery-1.webp";
import sayurGallery2 from "@/imports/sayur-runtuh-gallery-2.webp";
import sayurGallery3 from "@/imports/sayur-runtuh-gallery-3.webp";
import sayurGallery4 from "@/imports/sayur-runtuh-gallery-4.webp";
import cheeseCover from "@/imports/raining-cheese-cover.png";
import cheeseGallery1 from "@/imports/raining-cheese-gallery-1.webp";
import cheeseGallery2 from "@/imports/raining-cheese-gallery-2.webp";
import cheeseGallery3 from "@/imports/raining-cheese-gallery-3.webp";
import cheeseGallery4 from "@/imports/raining-cheese-gallery-4.webp";
import ringgitCover from "@/imports/ringgit-cover.webp";
import ringgitBalance from "@/imports/ringgit-balance.webp";
import ringgitShortcuts from "@/imports/ringgit-shortcuts.webp";
import ringgitReview from "@/imports/ringgit-review.webp";
import ringgitKillSwitch from "@/imports/ringgit-kill-switch.webp";
import ringgitAssistant from "@/imports/ringgit-assistant.webp";
import ringgitHome from "@/imports/ringgit-home.webp";
import ringgitJars from "@/imports/ringgit-jars.webp";
import ringgitTransfer from "@/imports/ringgit-transfer.webp";
import ringgitDeposit from "@/imports/ringgit-deposit.webp";
import ringgitInsights from "@/imports/ringgit-insights.webp";
import ringgitSecurity from "@/imports/ringgit-security.webp";

export type Highlight = {
  title: string;
  description: string;
};

export type Section = {
  heading: string;
  paragraphs: string[];
  // Optional images shown full width under the paragraphs.
  images?: (string | StaticImageData)[];
  // What each image shows, for people who can't see it. Same order as images.
  imageAlts?: string[];
};

// One design decision, shown beside the screen it explains.
export type Decision = {
  title: string;
  why: string;
  what: string;
  image: StaticImageData;
  imageAlt: string;
  caption: string;
  // Set to true for a close-up of a phone screen, so it is not enlarged.
  phoneCloseUp?: boolean;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  description: string;
  about: string[];
  highlights: Highlight[];
  // Add both of these to use the story layout: a short summary at the top and
  // each decision beside its screen. Decisions then replace the highlights.
  // outcomeLabel replaces the word "Outcome", for work that isn't finished.
  summary?: { problem: string; solution: string; outcome: string; outcomeLabel?: string };
  decisions?: Decision[];
  // Optional closing section shown after the decisions.
  closing?: Section;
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
  // Optional name for each gallery image, in the same order.
  galleryLabels?: string[];
  // Leave as "" when there is no Behance post; the link is then hidden.
  behanceUrl: string;
  // Add this to show the study as a large card on the home page.
  featured?: { problem: string; solution: string };
  // Set to true to take this study off the site (list, home page and its own
  // page) without deleting it. Set back to false to show it again.
  hidden?: boolean;
};

const allCaseStudies: CaseStudy[] = [
  {
    slug: "ringgit-digital-bank",
    title: "Ringgit Digital Bank (concept)",
    client: "Personal concept",
    description:
      "A concept for a Malaysian digital bank that covers everyday banking, savings and fixed deposits, while keeping money easy to understand and security easy to find.",
    about: [
      "Ringgit is a concept, not a real bank. I designed it and built it as a prototype you can click through, from opening an account to sending money, paying bills, saving and placing a fixed deposit.",
      "It runs on sample data. The names, balances and transactions are made up, and nothing connects to a real bank.",
    ],
    summary: {
      problem:
        "Full-service banking apps can feel cluttered, while simpler digital banks often offer less.",
      solution:
        "Designed one app that covers everyday banking, with a balance that adds up and security people can see.",
      outcome:
        "A working prototype with sample data. It hasn't been tested with customers, so there are no results to report yet.",
      outcomeLabel: "Where it stands",
    },
    decisions: [
      {
        title: "A balance that adds up",
        why: "My first version showed a total that didn't match the amounts below it. People can't trust a number they can't add up.",
        what: "The total is now the everyday account plus savings jars: money you can use today. Fixed deposits are locked, so they sit on their own card further down.",
        image: ringgitBalance,
        phoneCloseUp: true,
        imageAlt:
          "Top of the home screen. A total balance of RM 24,360.55, with the everyday account at RM 12,840.55 and jars at RM 11,520.00 shown below it.",
        caption: "The two amounts below the total add up to it",
      },
      {
        title: "Everyday jobs on the home screen",
        why: "Paying the same person or settling a bill are things people do often, so they shouldn't be several screens deep.",
        what: "Recent payees and common bills sit on the home screen, one tap away. Less common services are kept under More.",
        image: ringgitShortcuts,
        phoneCloseUp: true,
        imageAlt:
          "Send again row with four recent payees, above a JomPAY row with shortcuts for electricity, water and phone bills.",
        caption: "Send again and JomPAY shortcuts on the home screen",
      },
      {
        title: "A clear check before money leaves",
        why: "Approving a payment should be a moment to spot a mistake, not just another code to type.",
        what: "Before approving with Face ID, people see the amount, who it's going to and which account it comes from. The request expires after 45 seconds.",
        image: ringgitReview,
        imageAlt:
          "Approval sheet for sending RM 100.00 to Aisyah Rahman at Maybank, with Approve with Face ID and Reject buttons.",
        caption: "Reviewing a transfer before approving it",
      },
      {
        title: "An emergency stop you can find",
        why: "Security tools are often buried in settings, which is no help when someone thinks they're being scammed.",
        what: "The kill switch is on both the home and security screens. It explains exactly what will be frozen, and how to get access back, before anyone confirms.",
        image: ringgitKillSwitch,
        imageAlt:
          "Activate Kill Switch sheet listing what will happen: accounts frozen, cards locked and all sessions logged out, with Freeze everything now and Cancel buttons.",
        caption: "What the kill switch does, before you confirm",
      },
      {
        title: "An assistant that asks first",
        why: "Typing a request can be quicker than finding the right menu, but a payment should never go out by surprise.",
        what: "People can type something like \"Send RM50 to Aisyah\". The assistant repeats the details back, and the payment goes through the same approval step as any other. In the prototype it follows set rules rather than a live AI model.",
        image: ringgitAssistant,
        phoneCloseUp: true,
        imageAlt:
          "Chat where the user types Send RM50 to Aisyah. The assistant repeats the amount, name and bank, and shows an approve button.",
        caption: "The assistant confirms the details before anything is sent",
      },
    ],
    sections: [
      {
        heading: "Research",
        paragraphs: [
          "I compared existing banking apps, including Bank Islam, GXBank, AEON Bank and CIMB OCTO, to see what people in Malaysia already expect: DuitNow transfers, JomPAY bills, QR payments and savings pockets.",
          "Keeping those familiar patterns meant I could put the effort into the parts that felt confusing or hidden.",
        ],
      },
    ],
    closing: {
      heading: "What I'd do next",
      paragraphs: [
        "I'd test the prototype with people who use banking apps every day, starting with three tasks: explaining what their total balance includes, paying a repeat payee and finding the kill switch.",
      ],
    },
    highlights: [],
    role: "UI/UX Designer",
    duration: "Oct 2026",
    tools: ["React", "Vite"],
    year: "2026",
    tags: ["Mobile App", "Product Design", "Prototype"],
    image: ringgitCover,
    heroImage: ringgitCover,
    gallery: [ringgitHome, ringgitJars, ringgitTransfer, ringgitDeposit, ringgitInsights, ringgitSecurity],
    galleryLabels: [
      "Home screen",
      "Savings jars",
      "Sending money",
      "Placing a fixed deposit",
      "Spending insights",
      "Security settings",
    ],
    behanceUrl: "",
  },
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
    summary: {
      problem: "Articles, audio and video in one app could easily overwhelm people.",
      solution:
        "Gave reading, listening and watching their own tabs, with a mini-player that keeps going as you browse.",
      outcome:
        "Delivered in 14 weeks, from the content structure and navigation to the final iOS and Android screens.",
    },
    decisions: [
      {
        title: "A home for every format",
        why: "Putting articles, audio and video in one app could easily overwhelm people.",
        what: "Separate tabs for reading, listening and watching (Baca, Dengar, Tonton) give each format its own space, so they don't compete on one crowded screen.",
        image: kiranaFormats,
        imageAlt:
          "Two phone screens side by side. Dengar shows live radio and featured programmes. Tonton shows live video and popular clips.",
        caption: "The Dengar (listen) and Tonton (watch) screens",
      },
      {
        title: "A player that follows you",
        why: "Changing format shouldn't stop what someone is listening to.",
        what: "Radio, podcasts and videos keep playing in a mini-player while people carry on browsing.",
        image: kiranaMiniPlayer,
        phoneCloseUp: true,
        imageAlt:
          "Bottom of the home screen: a news story with the mini-player below it, showing a programme title and a pause button, above the main tabs.",
        caption: "The mini-player stays above the tabs while someone reads the news",
      },
      {
        title: "My Picks personalisation",
        why: "The app has to stay simple for a wide range of readers, who care about different topics.",
        what: "Readers choose their topics, from courts and business to sport and entertainment, and get a 'Pilihan Saya' (My Picks) feed built around them.",
        image: kiranaTopics,
        phoneCloseUp: true,
        imageAlt:
          "Topic selection screen in Malay asking for at least three topics. Current affairs, fashion and food are selected, and a Skip option sits at the top.",
        caption: "Choosing at least three topics, with the option to skip",
      },
      {
        title: "Recommended across brands",
        why: "Kirana brings several brands into one app, so people shouldn't have to visit each one separately.",
        what: "The home screen mixes recommended stories from mStar, Majoriti and other brands with the latest updates for each format.",
        image: kiranaRecommended,
        phoneCloseUp: true,
        imageAlt:
          "The Disyorkan (Recommended) row on the home screen, with a story from mStar next to a story from Majoriti.",
        caption: "Stories from mStar and Majoriti in one Disyorkan (Recommended) row",
      },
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
    year: "2022",
    tags: ["Mobile App", "Product Design", "UI/UX"],
    image: kiranaCover,
    heroImage: kiranaCover,
    gallery: [kiranaGallery1, kiranaGallery2, kiranaGallery3, kiranaGallery4],
    galleryLabels: ["Home screen", "Dengar (listen)", "Tonton (watch)", "Choosing topics"],
    behanceUrl: "",
    featured: {
      problem:
        "Articles, audio and video in one app could easily overwhelm people.",
      solution:
        "Gave reading, listening and watching their own tabs, with a mini-player that keeps going as you browse. Delivered in 14 weeks.",
    },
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
    sections: [
      {
        heading: "Process",
        paragraphs: [
          "I followed a double diamond process: business requirements and user research first, then user flows and the customer journey, then design, and finally handover to the client.",
        ],
        images: [carsifuProcess],
        imageAlts: [
          "Double diamond diagram. Discovery: business requirements and user research. Define: user flow and customer journey. Develop: design. Deliver: submission to client.",
        ],
      },
      {
        heading: "Research",
        paragraphs: [
          "I reviewed competing car classifieds, including Carlist, Carsome, MyTukar and WapCar, and wrote a user interview guide covering how people find a car online, what frustrates them and what they value in a listing.",
          "From this I created two personas. Atina is 23 and buying her first car on a tight budget. Derred is 40 and upgrading to a safe, practical family car.",
        ],
        images: [carsifuPersonas],
        imageAlts: [
          "Two persona cards. Atina, 23, works in admin in KL and wants an affordable, reliable first car for commuting. Derred, 40, is an IT professional in KL replacing an old car with a safe, practical family car.",
        ],
      },
      {
        heading: "From research to features",
        paragraphs: [
          "The research shaped a prioritised feature list: filters for brand, type, location, price, transmission, colour, fuel type and mileage, a 360° view, a loan calculator, side-by-side comparison, contacting sellers on WhatsApp, saving cars for later and certified inspection reports.",
        ],
      },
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
  {
    slug: "star-digital-access-subscription",
    title: "The Star Digital Access Subscription",
    client: "The Star (Star Media Group)",
    description:
      "A redesign of The Star's paid subscription page and purchase flow for desktop, tablet and mobile, shaped by a review of more than 10 international news publishers.",
    about: [
      "The Star Digital Access is the paid plan for TheStar.com.my and The Star app. I redesigned its subscription page and purchase flow for desktop, tablet and mobile, from early research to developer handoff. The new design is live.",
    ],
    summary: {
      problem:
        "Readers went through several pages before they could pay, and the plans were hard to compare.",
      solution:
        "Put the plans side by side, shortened the path to payment and gave ePaper and print their own section.",
      outcome:
        "The new design is live. In testing, all 4 participants completed a subscription and preferred it.",
    },
    decisions: [
      {
        title: "Plans you can compare at a glance",
        why: "The old plans were hard to compare, and most publishers I studied show just two or three core plans.",
        what: "Monthly, 12-month (marked Best Value) and a one-month free trial sit side by side, with one shared list of what every plan includes.",
        image: subscriptionPlans,
        imageAlt:
          "Three plan cards in a row: Monthly at RM 13.90, 12 Months at RM 12.33 a month marked Best Value and selected, and a 1 month free trial. One list of benefits and a Subscribe button sit below.",
        caption: "Plan cards on desktop",
      },
      {
        title: "Fewer steps to pay",
        why: "Readers went through several pages before they could pay.",
        what: "The flow is designed to cut the jump to a separate payment page, with payment options such as FPX and e-wallets shown up front.",
        image: subscriptionMobilePlans,
        imageAlt:
          "Phone screen with the three plans stacked, the list of benefits below them and a Subscribe button at the end.",
        caption: "Plans, benefits and the Subscribe button together on a phone",
      },
      {
        title: "ePaper and print, easier to find",
        why: "In testing, 3 of the 4 participants could not find the other plans from the home page.",
        what: "The final design gives ePaper and print their own section on the subscription page, with a clear link to the Newsstand bundles.",
        image: subscriptionOtherPlans,
        imageAlt:
          "Other Subscription Plans section with a card for The Star ePaper, a card for The Star Newspaper and a Go to Newsstand button.",
        caption: "The Other Subscription Plans section",
      },
      {
        title: "A path for every reader",
        why: "Other publishers also offer extras such as student, group and corporate plans.",
        what: "Corporate and group rates, student pricing, and promo and Newsstand codes sit on the same page as the main plans.",
        image: subscriptionEveryReader,
        imageAlt:
          "Tablet screen with a link for free, corporate and Newsstand codes above the plans, and corporate, group and student offers below them.",
        caption: "Codes above the plans, group and student offers below, on a tablet",
      },
      {
        title: "A welcome after subscribing",
        why: "A new subscriber's first visit should show them what they now have access to.",
        what: "New subscribers land on a 'Best stories to start reading' page.",
        image: subscriptionWelcome,
        imageAlt:
          "The Star website showing a Best stories to start reading page with a list of news articles.",
        caption: "The first page after subscribing",
      },
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The old flow sent readers through several pages before they could pay, and the plans were hard to compare. Readers also met different prices on web and app, and bundle offers only appeared on a separate Newsstand site.",
        ],
      },
      {
        heading: "Research",
        paragraphs: [
          "I studied how more than 10 international publishers, including The Economist, The Washington Post, Barron's, Bloomberg and The Times, structure their plans: how many options they show, monthly versus yearly pricing, bundles, and extras such as student, group, gift and corporate plans.",
          "Most show just two or three core plans, which shaped the simple side-by-side plan cards in the new design.",
        ],
      },
      {
        heading: "Usability testing",
        paragraphs: [
          "I tested the flow with 4 participants across four tasks: subscribing while logged out, subscribing while logged in, finding other plans such as ePaper and print, and buying an ePaper bundle.",
          "Everyone completed a monthly or yearly subscription and preferred the new design. But 3 of the 4 could not find the other plans from the home page, so ePaper and print now have their own section on the subscription page.",
        ],
      },
    ],
    highlights: [
      {
        title: "Plans you can compare at a glance",
        description:
          "Monthly, 12-month (marked Best Value) and a one-month free trial sit side by side, with one shared list of what every plan includes.",
      },
      {
        title: "Fewer steps to pay",
        description:
          "The flow is designed to cut the jump to a separate payment page, with payment options such as FPX and e-wallets shown up front.",
      },
      {
        title: "A path for every reader",
        description:
          "Corporate and group rates, student pricing, promo and Newsstand codes, and clear links to ePaper and print bundles.",
      },
      {
        title: "A welcome after subscribing",
        description:
          "New subscribers land on a 'Best stories to start reading' page, so their first visit shows them what they now have access to.",
      },
    ],
    role: "UI/UX Designer",
    duration: "Sep 2024 – 2025",
    tools: ["Figma", "FigJam"],
    year: "2025",
    tags: ["Web Design", "UX Research", "Subscriptions"],
    image: subscriptionCover,
    heroImage: subscriptionCover,
    gallery: [subscriptionGallery1, subscriptionGallery2, subscriptionGallery3, subscriptionGallery4],
    galleryLabels: [
      "Subscription page on desktop",
      "Subscription page on tablet",
      "Subscription page on a phone",
      "Welcome page after subscribing",
    ],
    behanceUrl: "",
    featured: {
      problem:
        "Readers went through several pages before they could pay, and the plans were hard to compare.",
      solution:
        "Put the plans side by side and shortened the path to payment, then tested it with 4 people. The new design is live.",
    },
  },
  {
    slug: "news-design-system",
    title: "News Design System (in progress)",
    client: "The Star & Majoriti (Star Media Group)",
    description:
      "A shared Figma design system for Star Media Group's news websites, built so The Star and Majoriti can run on the same components while keeping their own look.",
    about: [
      "I'm building a shared Figma design system for Star Media Group's news websites, starting with The Star and Majoriti. One set of components powers both brands, which keep their own colours and logos.",
    ],
    summary: {
      problem:
        "Each brand and page had grown its own versions of the same cards, buttons and menus.",
      solution:
        "I'm building one set of Figma components that powers both The Star and Majoriti, each with its own colours and logo.",
      outcome:
        "In progress. I've rebuilt around 20 real page templates with it, using more than 4,000 component instances.",
      outcomeLabel: "Where it stands",
    },
    decisions: [
      {
        title: "One system, many brands",
        why: "Separate versions made pages inconsistent and slowed down both designers and developers.",
        what: "The Star in red and Majoriti in blue are built from the same components, so a fix or improvement reaches both sites at once.",
        image: designSystemTwoBrands,
        imageAlt:
          "The same news list component shown twice: with a red heading for The Star and a blue heading for Majoriti.",
        caption: "The same list component for The Star (left) and Majoriti (right)",
      },
      {
        title: "Reusable building blocks",
        why: "The same cards, buttons and menus kept being made again for each brand and page.",
        what: "One set of navigation, article cards, tabs, buttons, labels, widgets, ad slots, footers and icons, ready to assemble new pages quickly.",
        image: designSystemBlocks,
        imageAlt:
          "Part of a page built from components: a grid of article cards, section headings and a news list.",
        caption: "Article cards, headings and a news list, with placeholder content",
      },
      {
        title: "Tested on real pages",
        why: "The components have to hold up across very different layouts.",
        what: "I rebuilt around 20 real page templates, including the home page, section pages such as Business and Lifestyle, the article page, For You, Bookmarks, My Library and Search.",
        image: designSystemForYou,
        imageAlt:
          "The Star's For You page built with the system, with topic tags, a list of followed stories and a timeline of latest news.",
        caption: "The For You page, rebuilt with the system",
      },
    ],
    closing: {
      heading: "What's next",
      paragraphs: [
        "I've prepared a workshop to bring designers and developers onto the system once it's ready.",
      ],
    },
    sections: [
      {
        heading: "Why a design system",
        paragraphs: [
          "Over time, each brand and page had grown its own versions of the same cards, buttons and menus. That made pages inconsistent and slowed down both designers and developers. The system is built for consistency, efficiency, scalability and better collaboration between the two teams.",
        ],
      },
    ],
    highlights: [
      {
        title: "One system, many brands",
        description:
          "The Star in red and Majoriti in blue are built from the same components, so a fix or improvement reaches both sites at once.",
      },
      {
        title: "Reusable building blocks",
        description:
          "Navigation, article cards, tabs, buttons, labels, widgets, ad slots, footers and an icon set, ready to assemble new pages quickly.",
      },
      {
        title: "Tested on real pages",
        description:
          "Around 20 page templates rebuilt with the system to prove the components hold up across very different layouts.",
      },
      {
        title: "Ready to roll out",
        description:
          "I've prepared a workshop to bring designers and developers onto the system once it's ready.",
      },
    ],
    role: "UI/UX Designer",
    duration: "Ongoing",
    tools: ["Figma", "Figma Variables"],
    year: "2025",
    tags: ["Design System", "UI/UX", "Web Design"],
    image: designSystemCover,
    heroImage: designSystemCover,
    gallery: [designSystemGallery1, designSystemGallery2, designSystemGallery3],
    galleryLabels: ["The Star home page", "Majoriti home page", "The Star For You page"],
    behanceUrl: "",
    featured: {
      problem:
        "Each brand and page had grown its own versions of the same cards, buttons and menus.",
      solution:
        "Building one set of Figma components for The Star and Majoriti, tested on around 20 real page templates.",
    },
  },
  {
    slug: "starproperty-website-redesign",
    hidden: true,
    title: "StarProperty Website Redesign (in progress)",
    client: "StarProperty (Star Media Group)",
    description:
      "A redesign of the StarProperty portal that starts with clear navigation, then rebuilds the key pages for buying, renting and new projects.",
    about: [
      "StarProperty is Star Media Group's property portal for buying, renting and new launches, along with property news, guides and events. I'm redesigning the site, starting with how people move around it.",
      "I first mapped the full navigation for desktop and mobile, then designed the key pages: home, listings with list and map views, property details, new projects, virtual tours, news, pullouts, developer and agent pages, and property insights.",
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The site does many jobs at once, from finding a home to reading market news. The navigation had to make the main paths obvious, both in a wide desktop menu and in a small mobile one.",
        ],
      },
    ],
    highlights: [
      {
        title: "Navigation mapped first",
        description:
          "Every top-level menu, sub-menu and destination page mapped for desktop and mobile before any screens were designed.",
      },
      {
        title: "Search up front",
        description:
          "The home page leads with a Buy/Rent switch and search by location, property type and price.",
      },
      {
        title: "Help with the decision",
        description:
          "Property pages include a mortgage calculator, asking versus transacted price trends, travel time and nearby amenities.",
      },
      {
        title: "Desktop and mobile",
        description:
          "Each page is designed for both sizes, with list and map views for listings.",
      },
    ],
    role: "UI/UX Designer",
    duration: "Ongoing",
    tools: ["Figma", "FigJam"],
    year: "2026",
    tags: ["Information Architecture", "Web Design", "UI/UX"],
    image: starpropertyCover,
    heroImage: starpropertyCover,
    gallery: [starpropertyGallery1, starpropertyGallery2, starpropertyGallery3],
    behanceUrl: "",
  },
  {
    slug: "e-kuntum-magazine-app",
    title: "e-Kuntum Magazine App",
    client: "Kuntum (Star Media Group)",
    description:
      "An iPhone and iPad app for Kuntum, Star Media Group's Malay-language children's magazine, bringing digital issues, videos and events together for kids and their parents.",
    about: [
      "Kuntum is Star Media Group's Malay-language magazine for children. e-Kuntum brings it to iPhone and iPad, with digital issues, animated videos and events in one app made for kids and their parents.",
      "I designed the app for both phone and tablet, from onboarding and profiles to subscriptions and the App Store preview screens.",
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The app serves two audiences at once. Children need something fun and easy to use, while parents need control over accounts, purchases and what their kids can see.",
        ],
      },
    ],
    highlights: [
      {
        title: "Profiles for the whole family",
        description:
          "Parent accounts with separate child profiles, fun avatars and PIN protection.",
      },
      {
        title: "Subscribe or buy single issues",
        description:
          "Monthly and yearly plans, in-app purchase, promo codes and back issues of the magazine.",
      },
      {
        title: "More than a magazine",
        description:
          "Animated series, cooking and science videos, workshops and events, plus a download library for reading offline.",
      },
      {
        title: "Find a stockist",
        description:
          "A map of shops selling the print magazine, so families can still buy a physical copy nearby.",
      },
    ],
    role: "UI/UX Designer",
    duration: "2020 – 2021",
    tools: ["Adobe XD", "Illustrator", "Photoshop"],
    year: "2021",
    tags: ["Mobile App", "Tablet App", "UI/UX"],
    image: ekuntumCover,
    heroImage: ekuntumCover,
    gallery: [ekuntumGallery1, ekuntumGallery2, ekuntumGallery3],
    behanceUrl: "",
  },
  {
    slug: "its-raining-cheese-game",
    title: "It's Raining Cheese: Anchor x Kuali Game",
    client: "Kuali (Star Media Group) with Anchor",
    description:
      "A 60-second catching game in the Kuali app for Anchor's Christmas campaign, where players caught falling cheese for points and a chance to win cash vouchers.",
    about: [
      "It's Raining Cheese was a sponsored mini-game inside the Kuali recipe app, made with Anchor for its Christmas 2020 campaign. Players had 60 seconds to catch as much falling cheese as they could, and the highest scores won cash vouchers.",
      "I designed the game from the concept and gameplay screens to the illustrations and in-game assets, then handed it over to the developers. It launched in the Kuali app in December 2020.",
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "The game had to put Anchor's products front and centre without feeling like an advert. It also needed rules anyone could understand in a few seconds, and a fair way to collect entries and rank players for the prizes.",
        ],
      },
    ],
    highlights: [
      {
        title: "Rules at a glance",
        description:
          "One instruction card shows the scoring: a cheese wedge is 10 points, an Anchor pack is 50 points, and vouchers are a bonus.",
      },
      {
        title: "Products as the gameplay",
        description:
          "Anchor's real cheese packs fall from the sky over a New Zealand farm scene, so the brand is part of the play rather than a banner beside it.",
      },
      {
        title: "Simple controls on a timer",
        description:
          "Two large arrow buttons move the basket left and right while a 60-second timer and the score stay in view.",
      },
      {
        title: "Email entry and a live scoreboard",
        description:
          "Players enter their email to take part, and a scoreboard shows the top five with masked emails to protect their privacy.",
      },
    ],
    role: "Game & UI Designer",
    duration: "December 2020 campaign",
    tools: ["Adobe XD", "Illustrator", "Photoshop"],
    year: "2020",
    tags: ["Mobile Game", "Brand Campaign", "UI Design"],
    image: cheeseCover,
    heroImage: cheeseCover,
    gallery: [cheeseGallery1, cheeseGallery2, cheeseGallery3, cheeseGallery4],
    behanceUrl: "",
  },
  {
    slug: "sayur-runtuh-game",
    title: "Sayur Runtuh: Kuali Mini-Game",
    client: "Kuali (Star Media Group)",
    description:
      "A colourful vegetable-catching game inside the Kuali recipe app, built to give food lovers a fun reason to open the app and come back.",
    about: [
      "Sayur Runtuh (\"falling vegetables\") is a casual mini-game inside Kuali, Star Media Group's recipe app. Players move a basket to catch vegetables as they fall, and the game opens from a playful button on the app's home screen.",
      "I designed the whole game, from the concept and gameplay to the illustrations, buttons and screens, and handed it over to the developers for launch in the Kuali app.",
    ],
    sections: [
      {
        heading: "The challenge",
        paragraphs: [
          "Kuali is a place to find recipes, so the game had to feel like part of that world and be quick to pick up between browsing recipes. It needed to work with one thumb on a phone, with no tutorial needed.",
        ],
      },
    ],
    highlights: [
      {
        title: "A world built from ingredients",
        description:
          "Broccoli, cabbage, pak choy, carrots, tomatoes, brinjal and chillies, drawn in a bright, friendly style that matches the recipes around it.",
      },
      {
        title: "Easy one-thumb controls",
        description:
          "Big left and right buttons move the basket, with the score and three lives always visible at the top.",
      },
      {
        title: "Special items",
        description:
          "Special items like a flaming chilli and a bursting broccoli change the pace of each round.",
      },
      {
        title: "A doorway from the app",
        description:
          "A Sayur Runtuh basket button floats on the Kuali home screen, so the game is one tap away from the recipes.",
      },
    ],
    role: "Game & UI Designer",
    duration: "Kuali app feature",
    tools: ["Adobe XD", "Illustrator"],
    year: "2020",
    tags: ["Mobile Game", "Illustration", "UI Design"],
    image: sayurCover,
    heroImage: sayurCover,
    gallery: [sayurGallery1, sayurGallery2, sayurGallery3, sayurGallery4],
    behanceUrl: "",
  },
];

// Newest first. Studies from the same year keep the order they are listed in.
// Hidden studies are left out everywhere.
export const caseStudies: CaseStudy[] = allCaseStudies.filter((study) => !study.hidden).sort(
  (a, b) => Number(b.year) - Number(a.year)
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}
