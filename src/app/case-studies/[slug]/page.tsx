import styles from "./case-study-detail.module.css";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies, getCaseStudy } from "../data";
import CoverTransition from "@/components/CoverTransition";
import Gallery from "@/components/Gallery";
import { StudyStory, StudySummary } from "@/components/StudyStory";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    return { title: "Case study not found" };
  }
  return {
    title: study.title,
    description: study.description,
    openGraph: {
      title: study.title,
      description: study.description,
      type: "article",
      // Made from the study's title and cover. Add one to public/og for each new study.
      images: [
        {
          url: `/og/${study.slug}.jpg`,
          width: 1200,
          height: 630,
          alt: `${study.title}, a case study by Muhamad Ilham`,
        },
      ],
    },
  };
}

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function CaseStudyDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const position = caseStudies.indexOf(study);
  const next = caseStudies[(position + 1) % caseStudies.length];

  return (
    <article className={styles.detailPage}>
      <div className={`container ${styles.header}`}>
        <Link href="/case-studies" className={styles.backLink}>
          &larr; Back to Case Studies
        </Link>
        <h1 className="fade-in">{study.title}</h1>
        <p className={`fade-in delay-1 ${styles.subtitle}`}>
          {study.description}
        </p>

        <div className={`fade-in delay-2 ${styles.meta}`}>
          <div className={styles.metaItem}>
            <strong>Client</strong>
            <span>{study.client}</span>
          </div>
          <div className={styles.metaItem}>
            <strong>Role</strong>
            <span>{study.role}</span>
          </div>
          <div className={styles.metaItem}>
            <strong>Timeline</strong>
            <span>{study.duration}</span>
          </div>
          <div className={styles.metaItem}>
            <strong>Year</strong>
            <span>{study.year}</span>
          </div>
        </div>
      </div>

      {study.summary && <StudySummary summary={study.summary} />}

      {/* Hero image — add `heroImage` in data.ts to replace this placeholder */}
      <div className={`container ${styles.heroWrap}`}>
        {study.heroImage ? (
          <CoverTransition slug={study.slug}>
            <Image
              src={study.heroImage}
              alt={`Cover image for ${study.title}`}
              sizes="(max-width: 1100px) 100vw, 1100px"
              className={styles.heroImage}
              preload
            />
          </CoverTransition>
        ) : (
          <div className={`${styles.imgPlaceholder} ${styles.heroPlaceholder}`}>
            <span className={styles.placeholderPlus}>+</span>
            <span>Add hero image</span>
            <small>data.ts → heroImage</small>
          </div>
        )}
      </div>

      {study.decisions ? (
        <StudyStory study={study} decisions={study.decisions} />
      ) : (
        <div className={`container ${styles.content}`}>
          <section className={styles.section}>
            <h2>Overview</h2>
            {study.about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </section>

          {study.sections?.map((section) => (
            <section key={section.heading} className={`reveal ${styles.section}`}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {section.images?.map((src, i) => (
                <Image
                  key={i}
                  src={src}
                  alt={section.imageAlts?.[i] ?? `${study.title}: ${section.heading} ${i + 1}`}
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  className={styles.heroImage}
                  style={{ marginTop: "1.5rem" }}
                />
              ))}
            </section>
          ))}

          <section className={styles.section}>
            <h2>Key Highlights</h2>
            <div className={styles.highlights}>
              {study.highlights.map((h) => (
                <div key={h.title} className={`reveal ${styles.highlight}`}>
                  <h3>{h.title}</h3>
                  <p>{h.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2>Tools</h2>
            <div className={styles.tools}>
              {study.tools.map((tool) => (
                <span key={tool} className={styles.tool}>{tool}</span>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2>Gallery</h2>
            <Gallery images={study.gallery} title={study.title} />
          </section>

          {study.behanceUrl && (
            <section className={styles.section}>
              <a
                href={study.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.behanceLink}
              >
                View the full case study on Behance &rarr;
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </section>
          )}
        </div>
      )}

      <nav aria-label="Next case study" className="container">
        <Link
          href={`/case-studies/${next.slug}`}
          className="group grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2"
        >
          <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
            <span className="font-mono text-[14px] text-muted-foreground">Next case study</span>
            <span className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
              {next.title}
            </span>
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </div>
          <CoverTransition slug={next.slug}>
            <div className="relative order-first aspect-[16/9] overflow-hidden bg-secondary md:order-last">
              {next.image && (
                <Image
                  src={next.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 660px"
                  className="object-cover object-top transition-transform duration-400 group-hover:scale-105"
                />
              )}
            </div>
          </CoverTransition>
        </Link>
      </nav>
    </article>
  );
}
