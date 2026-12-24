"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";

const STEPS = [
  {
    no: "01",
    title: "Discover",
    body: "I start by getting uncomfortably close to the problem — interviews, analytics, stakeholder maps, and a lot of listening. No solutions until we agree on what's actually broken.",
  },
  {
    no: "02",
    title: "Define",
    body: "Synthesis turns noise into a sharp point of view. We frame the problem, set success metrics, and align the team on a single, testable direction.",
  },
  {
    no: "03",
    title: "Design",
    body: "Fast, ugly, frequent. I work in flows and prototypes rather than pretty screens, pressure-testing ideas with real people before we commit pixels.",
  },
  {
    no: "04",
    title: "Deliver",
    body: "I partner tightly with engineering — documented systems, edge cases handled, motion specced. Then we measure, learn, and do it again.",
  },
];

const CAPABILITIES = [
  {
    name: "Design",
    items: ["UI/UX design", "Interaction design", "Information architecture", "Mobile apps", "Responsive web"],
  },
  {
    name: "Research",
    items: ["User research", "Personas", "Competitor benchmarking", "Usability testing"],
  },
  {
    name: "Systems & prototyping",
    items: ["Design systems", "Figma variables", "Prototyping", "Figma Make"],
  },
  {
    name: "Working with developers",
    items: ["Developer handoff", "Front-end collaboration", "HTML/CSS"],
  },
];

export default function Process() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="process"
      className="scroll-mt-24 bg-foreground py-24 text-background md:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <span
          className="font-mono text-[14px] text-background/80"
        >
          004 — How I work
        </span>

        <div className="mt-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 min-w-0 lg:col-span-7">
            <h2
              className="max-w-lg text-[40px] leading-[1.05] tracking-[-0.02em] md:text-[56px]"
              style={{ fontWeight: 500 }}
            >
              A process built to{" "}
              <span style={{ fontStyle: "italic", fontWeight: 400 }}>
                <span className="whitespace-nowrap">de-risk</span>
              </span>{" "}
              the unknown.
            </h2>

            <div className="mt-10 divide-y divide-background/15 border-y border-background/15">
              {STEPS.map((s, i) => (
                <div key={s.no}>
                  <button
                    type="button"
                    aria-expanded={open === i}
                    onClick={() => setOpen(open === i ? -1 : i)}
                    className="flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span
                      className="font-mono text-[14px] text-accent"
                    >
                      {s.no}
                    </span>
                    <span
                      className="flex-1 text-[26px] tracking-tight md:text-[32px]"
                      style={{ fontFamily: "var(--ff-display)", fontWeight: 500 }}
                    >
                      {s.title}
                    </span>
                    <motion.span animate={{ rotate: open === i ? 45 : 0 }}>
                      <Plus className="text-background/80" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-lg pb-7 pl-10 text-[18px] leading-relaxed text-background/80">
                          {s.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 min-w-0 lg:col-span-5 lg:pl-6">
            <p
              className="font-mono text-[14px] uppercase tracking-wide text-background/80"
            >
              Capabilities
            </p>
            <div className="mt-6 divide-y divide-background/15 border-y border-background/15">
              {CAPABILITIES.map((group) => (
                <div key={group.name} className="py-6">
                  <h3 className="text-[20px]">{group.name}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-background/20 px-3 py-1 text-[15px] text-background/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
