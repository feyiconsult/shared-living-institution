import React from "react";
import styles from "./styles.module.css";

type Props = {
  documentId: string;
  title: string;
  purpose: string;
  version: string;
  status: string;
  owner: string;
  lastUpdated: string;
  progress: number;
  relatedDocuments?: string[];
  children: React.ReactNode;
};

export default function InstitutionDocument({
  documentId,
  title,
  purpose,
  version,
  status,
  owner,
  lastUpdated,
  progress,
  relatedDocuments = [],
  children,
}: Props) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>{title}</h1>

        <div className={styles.meta}>
          <div>
            <strong>Document ID</strong>
            <span>{documentId}</span>
          </div>

          <div>
            <strong>Version</strong>
            <span>{version}</span>
          </div>

          <div>
            <strong>Status</strong>
            <span>{status}</span>
          </div>

          <div>
            <strong>Owner</strong>
            <span>{owner}</span>
          </div>

          <div>
            <strong>Last Updated</strong>
            <span>{lastUpdated}</span>
          </div>

          <div>
            <strong>Progress</strong>
            <span>{progress}%</span>
          </div>
        </div>

        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className={styles.purposeBox}>
          <h3>Purpose</h3>
          <p>{purpose}</p>
        </section>
      </header>

      <article className={styles.content}>
        {children}

        {relatedDocuments.length > 0 && (
          <section className={styles.related}>
            <h3>Related Documents</h3>

            <ul>
              {relatedDocuments.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}