"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";
import Marquee from "@/components/Marquee";
import RotatingWord from "@/components/home/RotatingWord";

const MARQUEE = [
  "Product Design",
  "Design Systems",
  "Prototyping",
  "User Research",
  "Interaction",
  "Accessibility",
];

const PRODUCTS = ["product", "website", "app", "component", "design system"];

export default function Hero({ caseStudyCount }: { caseStudyCount: number }) {
  // One pause button (on the moving strip) stops everything that moves here
  const [paused, setPaused] = useState(false);

  const stats = [
    { value: "11+", label: "Years designing" },
    { value: "3", label: "Companies" },
    { value: String(caseStudyCount), label: "Case studies" },
    { value: "4,000+", label: "Component instances in my news design system" },
  ];

  return (
    <section className="overflow-hidden pt-28 md:pt-40">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 min-w-0 lg:col-span-9">
            <p className="fade-in mb-6 flex items-center gap-3 font-mono text-[14px] text-muted-foreground">
              <span className="size-2 rounded-full bg-accent ring-1 ring-foreground/30" />
              Available for freelance opportunities
            </p>
            <h1 className="headline text-[clamp(2rem,calc(14vw-0.65rem),3.5rem)] leading-[1.04] tracking-[-0.045em] md:text-[clamp(3.5rem,8.4vw,7.75rem)]">
              <span className="headline-line">From first sketch </span>
              <span className="headline-line delay-1">to finished </span>
              <span className="headline-line delay-2">
                <RotatingWord words={PRODUCTS} paused={paused} />
              </span>
            </h1>
          </div>

          <div className="slide-up delay-2 col-span-12 flex flex-col justify-end gap-6 lg:col-span-3">
            <p className="max-w-md text-[18px] leading-relaxed text-body">
              I&apos;m Muhamad Ilham, a UI/UX designer in Malaysia. At Star Media
              Group I design news sites, apps, subscriptions and design systems, from
              research to developer handoff.
            </p>
            <a
              href="#work"
              className="group flex min-h-12 w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 text-[15px] text-on-accent ring-1 ring-inset ring-on-accent/55 focus-visible:outline-foreground transition-transform hover:-translate-y-0.5"
            >
              See the work
              <ArrowDownRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:mt-20 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-1 bg-card p-6">
              <dt className="text-[15px] text-muted-foreground">{s.label}</dt>
              <dd className="font-display text-[40px] font-semibold leading-none tracking-tight">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <Marquee words={MARQUEE} paused={paused} onToggle={() => setPaused((v) => !v)} />
    </section>
  );
}
