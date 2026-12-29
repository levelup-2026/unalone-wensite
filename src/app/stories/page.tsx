import styles from "@/app/home.module.css";
import Image from "next/image";
import gallery from "./gallery.module.css";
import { Points } from "@/components/sections/points";

export const metadata = { title: "Stories | Unalone" };

export default function StoriesPage() {
  return (
    <>
      <section id="stories"><div>
        <small>Stories of Change</small>
        <h1>Real People. Real Transformations.</h1>
        <div className={gallery.images}>
          {[[1179, 410], [1179, 442], [1170, 422], [739, 1600]].map(([width, height], index) => (
            <Image
              key={index}
              src={`/testimonilas-${index + 1}.jpeg`}
              alt={`Testimonial ${index + 1}`}
              width={width}
              height={height}
              sizes={index === 3 ? "(max-width: 760px) 100vw, 400px" : "(max-width: 760px) 100vw, 740px"}
            />
          ))}
        </div>
        <div className={styles.feature}>
          <div>
            <small>A Closer Look · Example 01</small>
            <h2>Finding the courage to speak up.</h2>
            <p className={styles.lead}>
              “The hardest part wasn&apos;t knowing what to say. It was finding the courage to start the conversation.”
            </p>
          </div>
          <Points items={[
            ["Before", "Avoiding difficult conversations out of fear or hesitation."],
            ["The First Step", "Learning to express feelings through simple and honest words."],
            ["Looking Back", "Understanding the value of listening as well as being heard."],
          ]} />
        </div>
      </div></section>
    </>
  );
}

