import Image from "next/image";
import Link from "next/link";
import { listPosts } from "./posts";
import { Carousel } from "./carousel";
import styles from "./blogs.module.css";

export const metadata = {
  title: "Blogs | Unalone",
  description: "Reflections on everyday thoughts, feelings and relationships from Unalone.",
};

export default function BlogsPage() {
  return (
    <section><div>
      <small>Unalone</small>
      <Carousel>
        {listPosts().map(({ slug, category, title, image }) => (
          <Link key={slug} href={`/blogs/${slug}`} className={styles.card}>
            <Image src={image} alt="" width={640} height={360}
              sizes="(max-width: 539px) 100vw, (max-width: 999px) 50vw, 265px" />
            <small>{category}</small>
            <h2>{title}</h2>
            <span>Read article <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </Carousel>
    </div></section>
  );
}
