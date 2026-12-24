import Link from "next/link";
import Image from "next/image";
import styles from "./case-studies.module.css";
import type { Metadata } from "next";
import { caseStudies } from "./data";
import CoverTransition from "@/components/CoverTransition";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "UI/UX case studies by Muhamad Ilham: news and media apps, subscriptions, website redesigns, design systems and mobile games.",
};

export default function CaseStudies() {
  return (
    <div className={styles.caseStudiesPage}>
      <div className={`container section ${styles.header}`}>
        <h1 className="fade-in">Case Studies</h1>
        <p className="fade-in delay-1">In-depth looks at my design process, problem-solving approach, and the results achieved.</p>
      </div>

      <div className={`container section ${styles.list}`}>
        {caseStudies.map((study) => (
          <div
            key={study.slug}
            className={`${styles.card} reveal`}
          >
            <CoverTransition slug={study.slug}>
              <div className={styles.imageCol}>
                {study.image ? (
                  <Image
                    src={study.image}
                    alt=""
                    fill
                    sizes="(max-width: 992px) 100vw, 50vw"
                    className={styles.image}
                  />
                ) : (
                  <div className={styles.placeholder}>
                    <span>+</span>
                    <small>Add thumbnail · data.ts</small>
                  </div>
                )}
              </div>
            </CoverTransition>
            <div className={styles.contentCol}>
               <div className={styles.meta}>
                 <span className={styles.year}>{study.year}</span>
                 <div className={styles.tags}>
                   {study.tags.map(tag => (
                     <span key={tag} className={styles.tag}>{tag}</span>
                   ))}
                 </div>
               </div>
               <h2>
                 <Link href={`/case-studies/${study.slug}`} className={styles.cardLink}>
                   {study.title}
                 </Link>
               </h2>
               <p>{study.description}</p>
               <span className={styles.readMore} aria-hidden="true">
                 Read case study &rarr;
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
