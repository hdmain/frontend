"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Check, Gamepad2, MapPin, Network, Server } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, type Locale } from "@/i18n/config";
import styles from "./SolutionFinder.module.css";

type Props = { t: Dictionary["advisor"]; locale: Locale };

const choiceIcons = [Gamepad2, Network, Server];

export default function SolutionFinder({ t, locale }: Props) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const choice = t.choices[selected];
  const Icon = choiceIcons[selected];
  const panelId = `${id}-panel`;

  function moveSelection(index: number) {
    setSelected((index + t.choices.length) % t.choices.length);
  }

  return (
    <section className={styles.section} id="solution-finder" aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className={styles.head}>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h2 className="sectionTitle" id={`${id}-title`}>
            {t.titleBefore} <span>{t.titleAccent}</span>
          </h2>
          <p className="sectionLead">{t.lead}</p>
        </header>

        <div className={styles.workspace}>
          <div className={styles.chooser}>
            <p className={styles.prompt}>{t.prompt}</p>
            <div className={styles.choices} role="tablist" aria-label={t.prompt}>
              {t.choices.map((item, index) => {
                const ChoiceIcon = choiceIcons[index];
                const active = index === selected;
                return (
                  <button
                    key={item.href}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${index}`}
                    aria-controls={panelId}
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    className={`${styles.choice} ${active ? styles.choiceActive : ""}`}
                    onClick={() => setSelected(index)}
                    onKeyDown={(event) => {
                      if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                      event.preventDefault();
                      const next = event.key === "ArrowDown" || event.key === "ArrowRight" ? index + 1 : index - 1;
                      moveSelection(next);
                      requestAnimationFrame(() => document.getElementById(`${id}-tab-${(next + t.choices.length) % t.choices.length}`)?.focus());
                    }}
                  >
                    <span className={styles.choiceIcon} aria-hidden="true"><ChoiceIcon size={19} strokeWidth={1.55} /></span>
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.steps} aria-label={t.stepsTitle}>
              <p className={styles.stepsTitle}>{t.stepsTitle}</p>
              <ol>
                {t.steps.map((step) => (
                  <li key={step.value}>
                    <span>{step.value}</span>
                    <div><strong>{step.title}</strong><p>{step.copy}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <article className={styles.recommendation} id={panelId} role="tabpanel" aria-labelledby={`${id}-tab-${selected}`}>
            <div className={styles.recommendationTop}>
              <span className={styles.recommendationIcon} aria-hidden="true"><Icon size={24} strokeWidth={1.4} /></span>
              <p>{t.recommendation}</p>
            </div>
            <h3>{choice.title}</h3>
            <p className={styles.description}>{choice.copy}</p>
            <p className={styles.location}><MapPin size={15} aria-hidden="true" />{choice.location}</p>
            <ul className={styles.highlights}>
              {choice.highlights.map((highlight) => <li key={highlight}><Check size={15} strokeWidth={2} aria-hidden="true" />{highlight}</li>)}
            </ul>
            <a className={`btn btnPrimary ${styles.explore}`} href={localePath(locale, choice.href)}>
              {t.explore}<ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className={styles.included}>
              <p>{t.includedTitle}</p>
              <ul>{t.included.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
