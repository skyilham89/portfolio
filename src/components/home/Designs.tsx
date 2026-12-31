import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DesignGallery from "@/components/DesignGallery";
import { featuredDesigns } from "@/app/designs/data";

export default function Designs() {
  return (
    <section id="designs" className="border-t border-border py-24 md:py-36">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <span className="font-mono text-[14px] text-muted-foreground">
          002 — Designs
        </span>
        <h2 className="mb-12 mt-3 max-w-xl text-[44px] leading-[1.02] md:text-[64px]">
          Concepts and <em className="font-normal">explorations.</em>
        </h2>

        <DesignGallery designs={featuredDesigns} />

        <Link
          href="/designs"
          className="group mt-12 inline-flex items-center gap-2 rounded-full border border-foreground px-6 py-3 text-[15px] transition-colors hover:bg-accent hover:text-on-accent focus-visible:outline-foreground"
        >
          View all designs
          <ArrowUpRight
            size={18}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
