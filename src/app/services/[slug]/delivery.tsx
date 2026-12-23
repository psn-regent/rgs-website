import { ClipboardCheck, Clock3, FileText, Check } from "lucide-react";
import type { Delivery as Practice } from "@/content/delivery";
import { Flow, Light } from "@/components/currents";
import styles from "./delivery.module.css";

export function Delivery({ practice }: { practice: Practice }) {
  const { sample } = practice;
  const Icon = {
    timeline: Clock3,
    record: FileText,
    checklist: ClipboardCheck,
  }[sample.kind];

  return (
    <section
      className={`wrap section ${styles.delivery}`}
      data-delivery={sample.kind}
    >
      <div data-reveal>
        <p className="kicker">Delivery in detail</p>
        <h2>{practice.title}</h2>
        <p className="lead">{practice.lead}</p>
        <div className={styles.checks}>
          {practice.checks.map(([title, detail]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </div>
      <article className={styles.sheet} data-reveal>
        <Flow className={styles.traces} viewBox="0 0 320 190">
          {Array.from({ length: 10 }, (_, i) => {
            const path = `M${24 + i * 15} -12 Q${110 + i * 5} 132 330 ${55 + i * 12}`;
            return (
              <g key={i}>
                <path d={path} stroke="#7bf2e5" strokeOpacity=".32" />
                {i % 4 === 0 && (
                  <Light
                    path={path}
                    phase={30 + i * 6}
                    seconds={12 + i}
                    size={0.78}
                  />
                )}
              </g>
            );
          })}
        </Flow>
        <div className={styles.sampleLabel}>
          <Icon aria-hidden size={21} />
          Illustrative example
        </div>
        <h3>{sample.title}</h3>
        <dl>
          {sample.rows.map(([name, value]) => (
            <div key={name}>
              <dt>
                {sample.kind === "checklist" && <Check size={18} aria-hidden />}
                {name}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p>{sample.decision}</p>
      </article>
    </section>
  );
}
