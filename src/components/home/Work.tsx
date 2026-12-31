"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CoverTransition from "@/components/CoverTransition";
import type { CaseStudy } from "@/app/case-studies/data";

type Project = Pick<
  CaseStudy,
  "slug" | "title" | "client" | "role" | "year" | "tags" | "image" | "featured"
>;

// Each filter shows the case studies that have the matching tag in data.ts.
const FILTERS = [
  { label: "All", tag: "" },
  { label: "Web", tag: "Web Design" },
  { label: "Mobile apps", tag: "Mobile App" },
  { label: "Games", tag: "Mobile Game" },
  { label: "Design systems", tag: "Design System" },
];

function FeaturedCard({ project: p, wide }: { project: Project; wide: boolean }) {
  return (
    <Link
      href={`/case-studies/${p.slug}`}
      className={`reveal group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-foreground/40 ${
        wide ? "md:col-span-2 lg:grid lg:grid-cols-12" : ""
      }`}
    >
      <CoverTransition slug={p.slug}>
        <div
          className={`relative aspect-[16/10] overflow-hidden bg-secondary ${
            wide ? "lg:col-span-7 lg:aspect-auto lg:min-h-[460px]" : ""
          }`}
        >
          {p.image && (
            <Image
              src={p.image}
              alt=""
              fill
              sizes={wide ? "(max-width: 1024px) 100vw, 760px" : "(max-width: 768px) 100vw, 640px"}
              className="object-cover transition-transform duration-400 group-hover:scale-[1.03]"
            />
          )}
        </div>
      </CoverTransition>

      <div
        className={`flex flex-1 flex-col p-6 md:p-8 ${wide ? "lg:col-span-5 lg:p-10" : ""}`}
      >
        <p className="font-mono text-[14px] text-muted-foreground">
          {p.role} · {p.year}
        </p>
        <h3 className={`mt-3 ${wide ? "text-[32px] lg:text-[40px]" : "text-[28px]"}`}>
          {p.title}
        </h3>
        <dl className="mt-6 flex flex-col gap-4 text-[16px] leading-relaxed">
          <div>
            <dt className="text-[15px] text-muted-foreground">The problem</dt>
            <dd className="text-body">{p.featured!.problem}</dd>
          </div>
          <div>
            <dt className="text-[15px] text-muted-foreground">What I did</dt>
            <dd className="text-body">{p.featured!.solution}</dd>
          </div>
        </dl>
        <span className="mt-auto flex items-center gap-2 pt-8 text-[16px] font-medium">
          Read case study
          <ArrowUpRight
            size={18}
            aria-hidden
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

function ProjectRow({ project: p, heading: Heading }: { project: Project; heading: "h3" | "h4" }) {
  return (
    <li className="reveal border-t border-border last:border-b">
      <Link
        href={`/case-studies/${p.slug}`}
        className="group flex items-center gap-4 py-5 md:gap-8"
      >
        <CoverTransition slug={p.slug}>
          <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl bg-secondary md:w-36">
            {p.image && (
              <Image
                src={p.image}
                alt=""
                fill
                sizes="144px"
                className="object-cover transition-transform duration-400 group-hover:scale-105"
              />
            )}
          </div>
        </CoverTransition>
        <div className="min-w-0 flex-1">
          <Heading className="text-[20px] underline-offset-4 group-hover:underline md:text-[24px]">
            {p.title}
          </Heading>
          <p className="mt-1 text-[15px] text-muted-foreground">{p.tags.join(" · ")}</p>
        </div>
        <span className="hidden font-mono text-[14px] text-muted-foreground sm:block">
          {p.year}
        </span>
        <ArrowUpRight
          size={20}
          aria-hidden
          className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </li>
  );
}

export default function Work({ projects }: { projects: Project[] }) {
  const [tag, setTag] = useState("");
  const shown = tag ? projects.filter((p) => p.tags.includes(tag)) : projects;
  const featured = shown.filter((p) => p.featured);
  const others = shown.filter((p) => !p.featured);

  return (
    <section id="work" className="py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[14px] text-muted-foreground">
              001 — Selected Work
            </span>
            <h2 className="mt-3 max-w-xl text-[44px] leading-[1.02] md:text-[64px]">
              Case studies, not <em className="font-normal">screenshots.</em>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setTag(f.tag)}
                aria-pressed={tag === f.tag}
                className={`min-h-11 rounded-full border px-4 text-[15px] transition-colors ${
                  tag === f.tag
                    ? "border-on-accent/55 bg-accent text-on-accent focus-visible:outline-foreground"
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

        {featured.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              // The first is full width. The rest pair up, and one left without
              // a partner goes full width too.
              <FeaturedCard
                key={p.slug}
                project={p}
                wide={i === 0 || (i === featured.length - 1 && i % 2 === 1)}
              />
            ))}
          </div>
        )}

        {others.length > 0 && (
          <div className="mt-12 md:mt-16">
            {featured.length > 0 && (
              <h3 className="mb-6 text-[28px] md:text-[32px]">More projects</h3>
            )}
            <ul>
              {others.map((p) => (
                <ProjectRow key={p.slug} project={p} heading={featured.length > 0 ? "h4" : "h3"} />
              ))}
            </ul>
          </div>
        )}

        <Link
          href="/case-studies"
          className="group mt-12 inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground px-6 text-[15px] transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline-foreground"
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
