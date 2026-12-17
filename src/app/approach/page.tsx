import Link from "next/link";
import styles from "@/app/home.module.css";
import { Icon } from "@/components/ui/icon";
import { Points } from "@/components/sections/points";

export const metadata = { title: "Our Approach | Unalone" };

export default function ApproachPage() {
  return (
    <>
      <section><div className={styles.split}>
        <div><small>Our approach</small><h1>You’re a person.<br/>Not a problem to fix.</h1>
        <p className={styles.lead}>The Mental Rewiring Blueprint™ starts with understanding your emotional and behavioural patterns.</p>
        <p>Your coach helps you recognise recurring challenges and work towards healthier responses through mental rewiring, emotional reconditioning and nervous system-focused practices.</p>
        <Link href="/about">Meet your support team ↗</Link></div>
        <div className={styles.paper}><h3>Support for your everyday life</h3><Points items={[
          ["Habits that work for you","Look at sleep, movement and your daily schedule."],
          ["Space for the bigger picture","Talk about stress, confidence and connection."],
          ["Clarity on care","Discuss where coaching can help and when to see a doctor."],
        ]}/></div>
      </div></section>
      <section className={styles.white} id="privacy"><div className={styles.split}>
        <div><Icon name="shield" size={30}/><h2>Personal means private.</h2><p>You decide how to begin and what to share.</p></div>
        <Points items={[
          ["A one-to-one conversation","Start with a question you haven’t felt comfortable asking before."],
          ["Share what feels right","You can leave a topic for another day."],
          ["Your story belongs to you","Sharing your experience publicly should always be your choice."],
        ]}/>
      </div></section>
      <section className={styles.tint}><div><h2>Ready to talk?</h2>
        <Link className="button" href="/contact">Book a consultation</Link></div></section>
    </>
  );
}

