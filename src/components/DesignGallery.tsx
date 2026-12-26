"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Design } from "@/app/designs/data";
import Lightbox from "./Lightbox";

export default function DesignGallery({ designs }: { designs: Design[] }) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10 lg:grid-cols-3">
        {designs.map((design, i) => (
          <button
            key={design.id}
            type="button"
            onClick={() => setSelected(i)}
            className="reveal group flex flex-col text-left"
          >
            <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-secondary md:rounded-2xl">
              <Image
                src={design.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-400 group-hover:scale-105"
              />
              <span className="absolute right-4 top-4 hidden size-11 items-center justify-center rounded-full bg-accent text-on-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex">
                <ArrowUpRight size={20} />
              </span>
            </span>
            <span className="mt-3 font-display text-[16px] font-semibold leading-snug md:mt-4 md:text-[20px]">
              {design.title}
            </span>
            <span className="mt-1 text-[15px] leading-snug text-muted-foreground md:text-[15px]">
              {design.category}
            </span>
          </button>
        ))}
      </div>

      {selected !== null && (
        <Lightbox
          items={designs.map((d) => ({
            src: d.fullImage ?? d.image,
            title: d.title,
            caption: d.category,
          }))}
          index={selected}
          onIndexChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
