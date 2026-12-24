import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const MARQUEE = [
  "Product Design",
  "Design Systems",
  "Prototyping",
  "User Research",
  "Interaction",
  "Accessibility",
];

export default function Hero({ caseStudyCount }: { caseStudyCount: number }) {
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
            <h1 className="slide-up text-[clamp(2.75rem,9vw,8.5rem)] leading-[0.95] tracking-[-0.03em]">
              Designing <em className="block font-normal md:font-light">interfaces</em> people{" "}
              <span className="text-muted-foreground">actually feel.</span>
            </h1>
          </div>

          <div className="slide-up delay-2 col-span-12 flex flex-col justify-end gap-6 lg:col-span-3">
            <p className="max-w-md text-[18px] leading-relaxed text-body">
              I&apos;m Muhamad Ilham, a senior UI/UX designer in Malaysia. At Star Media
              Group I design news sites, apps, subscriptions and design systems, from
              research to developer handoff.
            </p>
            <a
              href="#work"
              className="group flex min-h-12 w-fit items-center gap-2 rounded-full bg-foreground px-6 py-3 text-[15px] text-background transition-transform hover:-translate-y-0.5"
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
              <dd className="font-display text-[40px] font-medium leading-none tracking-tight">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="group mt-16 overflow-hidden border-y border-border bg-ink py-4 md:mt-20">
        <div className="marquee flex w-max whitespace-nowrap group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex min-w-[100vw] justify-around">
              {MARQUEE.map((word) => (
                <li
                  key={word}
                  className="flex items-center gap-10 pr-10 font-display text-[28px] font-normal italic text-paper md:text-[40px]"
                >
                  {word}
                  <ArrowUpRight className="text-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
