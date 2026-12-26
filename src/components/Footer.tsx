"use client";

import { useEffect, useState } from "react";
import { EMAIL, SOCIALS } from "@/lib/contact";

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kuala_Lumpur",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 1000 * 30);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="border-t border-border bg-ink text-paper">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-10 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-10">
        <p className="font-display text-[clamp(3.5rem,12vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.03em]">
          Ilham<span className="text-accent">.</span>
        </p>
        <div className="flex flex-col gap-1 font-mono text-[14px] text-paper/80 md:text-right">
          <div className="mb-3 flex flex-wrap gap-x-6 font-sans text-[15px] text-paper md:justify-end">
            {[{ label: "Email", href: `mailto:${EMAIL}` }, ...SOCIALS].map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {link.label}
                {link.href.startsWith("http") && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
            ))}
          </div>
          <span>Jenjarom, Selangor{time && ` — ${time} local`}</span>
          <span>Designed & built with intent</span>
          <span suppressHydrationWarning>© {new Date().getFullYear()} Muhamad Ilham</span>
        </div>
      </div>
    </footer>
  );
}
