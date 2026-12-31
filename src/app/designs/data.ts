import type { StaticImageData } from "next/image";
import dribbble1 from "@/imports/designs/dribbble-1.webp";
import dribbble2 from "@/imports/designs/dribbble-2.webp";
import dribbble3 from "@/imports/designs/dribbble-3.webp";
import dribbble4 from "@/imports/designs/dribbble-4.webp";
import dribbble5 from "@/imports/designs/dribbble-5.webp";
import dribbble6 from "@/imports/designs/dribbble-6.webp";
import globalPulseFull from "@/imports/designs/global-pulse-full.webp";
import starpropertyFull from "@/imports/designs/starproperty-full.webp";
import widgetWatch from "@/imports/widget-watch.webp";
import wildroot from "@/imports/designs/wildroot.webp";
import thestarIcons from "@/imports/designs/thestar-icons.webp";
import bankingApp from "@/imports/designs/banking-app.webp";
import rainingCheese from "@/imports/designs/raining-cheese.webp";
import sayurRuntuh from "@/imports/designs/sayur-runtuh.webp";

export type Design = {
  id: number;
  title: string;
  category: string;
  image: StaticImageData;
  fullImage?: StaticImageData;
};

// Newest first. Both the Designs page and the home page follow this order, so
// add new pieces at the top.
export const designs: Design[] = [
  { id: 9, title: "Banking App Quick Transfer", category: "Mobile App Concept", image: bankingApp }, // Oct 2026
  { id: 7, title: "WildRoot Wildlife App", category: "Mobile App Concept", image: wildroot }, // date not confirmed
  { id: 1, title: "Rewards Landing Page", category: "Web UI", image: dribbble1 }, // May 2026
  { id: 2, title: "Reward Theme & Dark Mode", category: "Mobile UI", image: dribbble2 }, // 5 Feb 2026
  { id: 3, title: "iOS 26 Liquid Glass", category: "App Design", image: dribbble3 }, // 1 Feb 2026
  { id: 4, title: "Appreciation Page", category: "Web UI", image: dribbble4, fullImage: globalPulseFull }, // 1 Feb 2026
  { id: 5, title: "Property Classified", category: "Web Design", image: dribbble5, fullImage: starpropertyFull }, // Nov 2025
  { id: 6, title: "Apple Watch Widget", category: "Apple Watch UI", image: dribbble6, fullImage: widgetWatch }, // Oct 2024
  { id: 8, title: "The Star App Icon Refresh", category: "Icon Design", image: thestarIcons }, // 2023
  { id: 10, title: "It's Raining Cheese", category: "Sponsored Game · Kuali × Anchor", image: rainingCheese }, // 2020
  { id: 11, title: "Sayur Runtuh", category: "Sponsored Game · Kuali", image: sayurRuntuh }, // 2020
];

// The pieces shown on the home page.
const featuredIds = [9, 7, 2, 3, 6, 8];

export const featuredDesigns = designs.filter((design) => featuredIds.includes(design.id));
