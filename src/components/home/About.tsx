"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import profile from "@/imports/profile.jpg";

const CLIENTS = ["Star Media Group", "Touchpoint International", "Pocket Pixel"];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 min-w-0 lg:col-span-5">
            <div className="sticky top-28">
              <span
                className="font-mono text-[13px] tracking-tight text-muted-foreground"
              >
                003 — About
              </span>
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mt-5 overflow-hidden rounded-2xl border border-border bg-secondary"
              >
                <Image
                  src={profile}
                  alt="Portrait of Muhamad Ilham"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="aspect-[4/5] w-full object-cover"
                />
              </motion.div>
            </div>
          </div>

          <div className="col-span-12 flex min-w-0 flex-col justify-center lg:col-span-7">
            <h2
              className="text-[34px] leading-[1.15] tracking-[-0.01em] md:text-[46px]"
              style={{ fontWeight: 400 }}
            >
              I believe the best interfaces{" "}
              <span style={{ fontStyle: "italic", fontWeight: 300 }}>
                disappear
              </span>{" "}
              — leaving only the thing a person came to do. My job is to remove
              everything between intent and outcome.
            </h2>

            <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
              Over 11 years I&apos;ve designed user-centered web and mobile interfaces
              for media and digital platforms — from wireframes and user flows to
              interactive prototypes and design systems. I care most about the
              unglamorous work: empty states, error copy, loading moments, and the
              second-order effects of every decision.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {[
                { t: "Currently", d: "UI/UX Designer, Star Media Group Berhad" },
                { t: "Based in", d: "Jenjarom, Selangor (GMT+8)" },
                { t: "Focus", d: "Web & mobile interfaces, design systems" },
                { t: "Tools", d: "Figma, Adobe CC, Framer, HTML/CSS" },
              ].map((row) => (
                <div key={row.t} className="bg-card p-6">
                  <p
                    className="font-mono text-[12px] uppercase tracking-wide text-muted-foreground"
                  >
                    {row.t}
                  </p>
                  <p className="mt-2 text-[16px]">{row.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <p
                className="font-mono text-[12px] uppercase tracking-wide text-muted-foreground"
              >
                Experience across
              </p>
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                {CLIENTS.map((c) => (
                  <span
                    key={c}
                    className="text-[22px] text-muted-foreground transition-colors hover:text-foreground"
                    style={{ fontFamily: "var(--ff-display)", fontWeight: 500 }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/about"
              className="group mt-12 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-6 py-3 text-[15px] text-background transition-transform hover:-translate-y-0.5"
            >
              Full experience
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
