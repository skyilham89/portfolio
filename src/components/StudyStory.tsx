import type { ReactNode } from "react";
import Image from "next/image";
import type { CaseStudy, Decision } from "@/app/case-studies/data";
import Gallery from "@/components/Gallery";

const labelClass = "font-mono text-[14px] text-muted-foreground";
const headingClass =
  "font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.02em]";
const bodyClass = "max-w-[62ch] text-[18px] leading-[1.65] text-body";

export function StudySummary({ summary }: { summary: NonNullable<CaseStudy["summary"]> }) {
  const items = [
    ["The problem", summary.problem],
    ["What I did", summary.solution],
    [summary.outcomeLabel ?? "Outcome", summary.outcome],
  ];
  return (
    <section aria-label="Summary" className="container">
      <dl className="mb-10 grid overflow-hidden rounded-2xl border border-border bg-card md:mb-14 md:grid-cols-3">
        {items.map(([label, text]) => (
          <div
            key={label}
            className="border-t border-border p-6 first:border-t-0 md:border-l md:border-t-0 md:p-8 md:first:border-l-0"
          >
            <dt className={labelClass}>{label}</dt>
            <dd className="mt-3 text-[18px] leading-[1.55]">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Heading on the left, text on the right.
function Row({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-border py-10 first:border-t-0 md:grid-cols-12 md:gap-10 md:py-14">
      <h2 className={`${headingClass} md:col-span-4`}>{heading}</h2>
      <div className="flex flex-col gap-4 md:col-span-8">{children}</div>
    </section>
  );
}

function DecisionRow({ decision }: { decision: Decision }) {
  const { image } = decision;
  // Phone screens stay near their real size instead of filling the column.
  const isPhone = image.height > image.width;
  const maxWidth = isPhone ? "max-w-[320px]" : decision.phoneCloseUp ? "max-w-[400px]" : "";
  return (
    <li className="grid items-center gap-8 py-10 md:grid-cols-12 md:gap-10 md:py-14">
      <div className="md:col-span-5">
        <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
          {decision.title}
        </h3>
        <p className={`${labelClass} mt-6`}>Why</p>
        <p className="mt-1.5 text-[18px] leading-[1.6] text-body">{decision.why}</p>
        <p className={`${labelClass} mt-5`}>What I did</p>
        <p className="mt-1.5 text-[18px] leading-[1.6] text-body">{decision.what}</p>
      </div>
      <figure className="reveal md:col-span-7">
        <div className="rounded-2xl border border-border bg-secondary p-4 md:p-8">
          <Image
            src={image}
            alt={decision.imageAlt}
            sizes={maxWidth ? "400px" : "(max-width: 768px) 100vw, 640px"}
            className={`mx-auto h-auto w-full rounded-xl border border-border bg-white ${maxWidth}`}
          />
        </div>
        <figcaption className="mt-3 text-[15px] text-muted-foreground">{decision.caption}</figcaption>
      </figure>
    </li>
  );
}

export function StudyStory({ study, decisions }: { study: CaseStudy; decisions: Decision[] }) {
  return (
    <div className="container">
      <div className="mb-16 md:mb-24">
      <Row heading="Overview">
        {study.about.map((text) => (
          <p key={text} className={bodyClass}>{text}</p>
        ))}
      </Row>

      {study.sections?.map((section) => (
        <Row key={section.heading} heading={section.heading}>
          {section.paragraphs.map((text) => (
            <p key={text} className={bodyClass}>{text}</p>
          ))}
        </Row>
      ))}

      <section className="border-t border-border pt-10 md:pt-14">
        <h2 className={headingClass}>Design decisions</h2>
        <ul className="divide-y divide-border">
          {decisions.map((decision) => (
            <DecisionRow key={decision.title} decision={decision} />
          ))}
        </ul>
      </section>

      {study.closing && (
        <Row heading={study.closing.heading}>
          {study.closing.paragraphs.map((text) => (
            <p key={text} className={bodyClass}>{text}</p>
          ))}
        </Row>
      )}

      <section className="border-t border-border pt-10 md:pt-14">
        <h2 className={`${headingClass} mb-8`}>Full screens</h2>
        <Gallery images={study.gallery} title={study.title} labels={study.galleryLabels} />
        <p className="mt-8 text-[16px] text-body">
          <span className={`${labelClass} mr-2`}>Tools</span> {study.tools.join(", ")}
        </p>
      </section>

      {study.behanceUrl && (
        <a
          href={study.behanceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-11 items-center underline underline-offset-4"
        >
          View the full case study on Behance
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      </div>
    </div>
  );
}
