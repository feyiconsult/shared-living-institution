import React from "react";
import styles from "./styles.module.css";

type ContentCardProps = {
  title: string;
  status?: string;
  owner?: string;
  version?: string;
  updated?: string;
  reviewCycle?: string;
  children: React.ReactNode;
};

export default function ContentCard({
  title,
  status,
  owner,
  version,
  updated,
  reviewCycle,
  children,
}: ContentCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2>{title}</h2>

        {status && (
          <span className={styles.status}>
            {status}
          </span>
        )}
      </div>

      <div className={styles.meta}>
        {owner && (
          <div>
            <strong>Owner</strong>
            <p>{owner}</p>
          </div>
        )}

        {version && (
          <div>
            <strong>Version</strong>
            <p>{version}</p>
          </div>
        )}

        {updated && (
          <div>
            <strong>Last Updated</strong>
            <p>{updated}</p>
          </div>
        )}

        {reviewCycle && (
          <div>
            <strong>Review Cycle</strong>
            <p>{reviewCycle}</p>
          </div>
        )}
      </div>

      <div className={styles.body}>
        {children}
      </div>
    </div>
  );
}