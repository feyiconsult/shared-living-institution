import type { ReactNode } from "react";
import Layout from "@theme/Layout";
import styles from "./index.module.css";

import ExecutiveSummary from "@site/src/components/ExecutiveSummary";
import DashboardCard from "@site/src/components/DashboardCard";

export default function Home(): ReactNode {
  return (
    <Layout
      title="Institutional Operating System"
      description="Shared-Living Institution"
    >
      <main className={styles.dashboard}>
        <h1>Shared-Living Institution</h1>

        <p className={styles.subtitle}>
          Institutional Operating System (IOS)
        </p>

        <hr />

        <ExecutiveSummary />

        <section className={styles.section}>
          <h2>Executive Dashboard</h2>

          <div className={styles.cardGrid}>
            <DashboardCard
              title="Institution Blueprint"
              progress={35}
            />

            <DashboardCard
              title="Operating System"
              progress={12}
            />

            <DashboardCard
              title="Governance Framework"
              progress={8}
            />
          </div>
        </section>
      </main>
    </Layout>
  );
}