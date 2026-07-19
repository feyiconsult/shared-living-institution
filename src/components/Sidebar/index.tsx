import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>

      <h2 className={styles.title}>
        IOS
      </h2>

      <nav>

        <Link className={styles.link} to="/">
          Dashboard
        </Link>

        <Link className={styles.link} to="/institution-blueprint">
  Institution Blueprint
</Link>

<Link className={styles.link} to="/operating-system">
  Operating System
</Link>

<Link className={styles.link} to="/governance">
  Governance
</Link>

<Link className={styles.link} to="/programmes">
  Programmes
</Link>

<Link className={styles.link} to="/knowledge-centre">
  Knowledge Centre
</Link>

<Link className={styles.link} to="/projects">
  Projects
</Link>

 <Link className={styles.link} to="/development-history">
  Development History
</Link>

<Link className={styles.link} to="/reports">
  Reports
</Link>

<Link className={styles.link} to="/settings">
  Settings
</Link>

      </nav>

    </aside>
  );
}