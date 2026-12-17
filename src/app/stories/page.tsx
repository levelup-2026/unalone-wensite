import styles from "@/app/home.module.css";
import { Icon } from "@/components/ui/icon";
import { Points } from "@/components/sections/points";

export const metadata = { title: "Stories | Unalone" };

export default function StoriesPage() {
  return (
    <>
      <section id="stories"><div>
        <small>Progress stories · Illustrative examples</small><h1>Quiet progress. Meaningful change.</h1>
        <p>These examples show what personal goals can look like. They are fictional, not client testimonials.</p>
        <div className={styles.three}>{[
          ["Confidence","I asked my partner if we could talk over breakfast, away from the pressure of the moment."],
          ["Overthinking","I wrote down the questions I’d been putting off asking my doctor."],
          ["Emotional awareness","I found a way to explain what I was worried about without making a joke of it."],
        ].map(([title,quote],i)=><article key={title} className={styles.paper}><small><Icon name="chat"/> Example 0{i+1}</small><p>{title}</p><h3>“{quote}”</h3></article>)}</div>
        <div className={styles.feature}><div><small>A closer look · Example 01</small><h2>Finding the words to start.</h2><p className={styles.lead}>“The hardest part was asking for ten minutes to talk.”</p></div>
        <Points items={[["Before","Avoiding the subject because it felt awkward."],["First step","Practising one sentence ahead of the conversation."],["Looking back","Making space to hear a partner’s perspective too."]]}/></div>
      </div></section>
    </>
  );
}

