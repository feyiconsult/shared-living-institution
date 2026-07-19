import type { ReactNode } from "react";
import styles from "./styles.module.css";

type WorkspaceProps = {
  title: string;
  navigation: ReactNode;
  children: ReactNode;
  inspector: ReactNode;
};

export default function Workspace({
  title,
  navigation,
  children,
  inspector,
}: WorkspaceProps) {
  return (
    <div className={styles.workspace}>

      <aside className={styles.navigation}>
        {navigation}
      </aside>

      <main className={styles.main}>

        <h1>{title}</h1>

        <div className={styles.content}>
          {children}
        </div>

      </main>

      <aside className={styles.inspector}>
        {inspector}
      </aside>

    </div>
  );
}