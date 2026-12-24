"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  tags: string[];
  image: string | StaticImageData;
};

// Each filter shows the case studies that have the matching tag in data.ts.
const FILTERS = [
  { label: "All", tag: "" },
  { label: "Web", tag: "Web Design" },
  { label: "Mobile apps", tag: "Mobile App" },
  { label: "Games", tag: "Mobile Game" },
  { label: "Design systems", tag: "Design System" },
];

export default function Work({ projects }: { projects: Project[] }) {
  const [tag, setTag] = useState("");
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects;

  return (
    <section id="work" className="scroll-mt-16 py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[13px] tracking-tight text-muted-foreground">
              001 — Selected Work
            </span>
            <h2 className="mt-3 max-w-xl text-[44px] leading-[1.02] md:text-[64px]">
              Case studies, not <em className="font-light">screenshots.</em>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setTag(f.tag)}
                aria-pressed={tag === f.tag}
                className={`min-h-11 rounded-full border px-4 text-[14px] transition-colors ${
                  tag === f.tag
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <p role="status" className="sr-only">
          {shown.length} case {shown.length === 1 ? "study" : "studies"} shown
        </p>

        <motion.div layout className="relative mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.div
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
              >
                <Link
                  href={`/case-studies/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    {p.image && (
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                  <div className="flex flex-1 items-end justify-between gap-4 p-6">
                    <div>
                      <h3 className="text-[24px]">{p.title}</h3>
                      <p className="mt-2 text-[15px] text-muted-foreground">
                        {p.tags.join(" · ")}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[13px] text-muted-foreground">
                      {p.year}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Link
          href="/case-studies"
          className="group mt-12 inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground px-6 text-[15px] transition-colors hover:bg-foreground hover:text-background"
        >
          Read the case study summaries
          <ArrowUpRight
            size={18}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
