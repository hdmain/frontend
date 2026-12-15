import type { Dictionary } from "@/i18n/dictionaries";
import Image from "next/image";
import { asset } from "@/lib/basePath";
import { Cpu, Globe2, ShieldCheck, Building2 } from "lucide-react";
import styles from "./WhyUs.module.css";

type Props = { t: Dictionary["why"] };
const icons = [Globe2, ShieldCheck, Cpu, Building2];

export default function WhyUs({ t }: Props) {
  return (
    <section className={styles.section} id="why">
      <div className="container">
        <header className={styles.head}>
          <p className="overline">{t.eyebrow}</p>
          <h2 className="sectionTitle">
            {t.titleBefore} <span className={styles.brand}>{t.titleBrand}</span>
          </h2>
          <p className="sectionLead">{t.lead}</p>
          <div className={styles.photo}><Image src={asset("/media/atman/waw1-181.jpg")} alt="" fill sizes="(max-width: 860px) 90vw, 40vw" /></div>
        </header>

        <ol className={styles.grid}>
          {t.items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <li key={item.value} className={styles.item}>
                <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                <p className={styles.value}>{item.value}</p>
                <h3>{item.title}</h3>
                <p className={styles.copy}>{item.copy}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
