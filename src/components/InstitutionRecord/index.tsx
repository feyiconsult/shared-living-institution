import React from "react";
import styles from "./styles.module.css";

type InstitutionRecordProps = {
  title: string;
  status?: string;
  owner?: string;
  version?: string;
  updated?: string;
  reviewCycle?: string;
  children: React.ReactNode;
};

export default function InstitutionRecord({
  title,
  status,
  owner,
  version,
  updated,
  reviewCycle,
  children,
}: InstitutionRecordProps) {
  return (
    <article className={styles.record}>

      <header className={styles.header}>

        <div>
          <h2>{title}</h2>
        </div>

        {status && (
          <span className={styles.status}>
            {status}
          </span>
        )}

      </header>

      <section className={styles.metadata}>

        <div>
          <label>Owner</label>
          <p>{owner}</p>
        </div>

        <div>
          <label>Version</label>
          <p>{version}</p>
        </div>

        <div>
          <label>Last Updated</label>
          <p>{updated}</p>
        </div>

        <div>
          <label>Review Cycle</label>
          <p>{reviewCycle}</p>
        </div>

      </section>

      <section className={styles.content}>
        {children}
      </section>

    </article>
  );
}