import styles from "./styles.module.css";

export default function ExecutiveSummary() {
  return (
    <div className={styles.summaryGrid}>

      <div className={styles.summaryCard}>
        <h4>Institution Progress</h4>
        <p>35%</p>
      </div>

      <div className={styles.summaryCard}>
        <h4>Current Sprint</h4>
        <p>Sprint 8</p>
      </div>

      <div className={styles.summaryCard}>
        <h4>Institution Health</h4>
        <p>Healthy</p>
      </div>

      <div className={styles.summaryCard}>
        <h4>Next Milestone</h4>
        <p>Governance Framework</p>
      </div>

    </div>
  );
}