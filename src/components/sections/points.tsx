import styles from "@/app/home.module.css";

export function Points({ items }: { items: string[][] }) {
  return <div className={styles.points}>{items.map(([title, text]) =>
    <div key={title}><strong>{title}</strong><p>{text}</p></div>
  )}</div>;
}
