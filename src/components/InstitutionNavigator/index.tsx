import styles from "./styles.module.css";

type Item = {
  id: string;
  label: string;
};

type InstitutionNavigatorProps = {
  title: string;
  items: Item[];
};

export default function InstitutionNavigator({
  title,
  items,
}: InstitutionNavigatorProps) {
  return (
    <>
      <h3>{title}</h3>

      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={styles.link}
            >
              <span className={styles.dot}></span>

              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}