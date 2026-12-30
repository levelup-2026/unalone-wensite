import styles from "../blogs.module.css";

export default function ArticleLoading() {
  return (
    <section className={styles.post}>
      <div className={styles.article} role="status">Loading article…</div>
    </section>
  );
}
