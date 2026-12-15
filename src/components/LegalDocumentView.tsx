import type { LegalDocument } from "@/lib/legal";
import styles from "./LegalDocumentView.module.css";

type Props = {
  doc: LegalDocument;
  updatedLabel: string;
};

export default function LegalDocumentView({ doc, updatedLabel }: Props) {
  return (
    <article className={styles.article}>
      <header className={styles.head}>
        <h1 className={styles.title}>{doc.title}</h1>
        <p className={styles.updated}>
          {updatedLabel}: {doc.updated}
        </p>
      </header>

      <nav className={styles.contents} aria-label={doc.title}>
        {doc.sections.map((section, index) => (
          <a key={section.heading} href={`#section-${index + 1}`}>{section.heading}</a>
        ))}
      </nav>
      <div className={styles.document}>
        {doc.sections.map((section, index) => (
          <section id={`section-${index + 1}`} key={section.heading} className={styles.section}>
            <h2 className={styles.heading}>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.p}>
                {paragraph}
              </p>
            ))}
            {section.list ? (
              <ul className={styles.list}>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </article>
  );
}
