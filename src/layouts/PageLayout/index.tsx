import type { ReactNode } from "react";
import Layout from "@theme/Layout";

import Sidebar from "@site/src/components/Sidebar";
import styles from "./styles.module.css";

type PageLayoutProps = {
  title: string;
  children: ReactNode;
};

export default function PageLayout({
  title,
  children,
}: PageLayoutProps) {
  return (
    <Layout title={title}>
      <main className={styles.page}>

        <div className={styles.layout}>

          <Sidebar />

          <section className={styles.content}>
            {children}
          </section>

        </div>

      </main>
    </Layout>
  );
}