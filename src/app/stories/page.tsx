import styles from "@/app/home.module.css";
import Image from "next/image";
import gallery from "./gallery.module.css";
import { Points } from "@/components/sections/points";

export const metadata = { title: "Stories | Unalone" };

export default function StoriesPage() {
  return (
    <>
      <section id="stories"><div>
        <small>Progress stories</small>
        <h1>Quiet progress. Meaningful change.</h1>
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
        <div className={styles.feature}><div><small>A closer look · Example 01</small><h2>Finding the words to start.</h2><p className={styles.lead}>“The hardest part was asking for ten minutes to talk.”</p></div>
        <Points items={[["Before","Avoiding the subject because it felt awkward."],["First step","Practising one sentence ahead of the conversation."],["Looking back","Making space to hear a partner’s perspective too."]]}/></div>
      </div></section>
    </>
  );
}

