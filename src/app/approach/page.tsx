import Link from "next/link";
import styles from "@/app/home.module.css";
import { Icon } from "@/components/ui/icon";
import { Points } from "@/components/sections/points";

export const metadata = { title: "Our Approach | Unalone" };

export default function ApproachPage() {
  return (
    <>
      <section className={styles.approach}>
        <div>
          <small>Our Approach — The Unalone Method</small>
          <h1>The Mental Rewiring Blueprint™: A Personalised Approach to Better Mental Well-Being</h1>
          <p className={styles.lead}>Our Mental Rewiring Blueprint™ begins with a focused 60-minute session to uncover the deeper patterns behind your anxiety, stress, overthinking and emotional exhaustion. You then receive a personalised roadmap to address these patterns, strengthen emotional resilience and work towards lasting mental well-being.</p>
          <Link href="/about">Meet your support team ↗</Link>
        </div>
      </section>
      <section className={`${styles.white} ${styles.approach}`}>
        <div className={styles.split}>
          <div>
            <small>The Methodology</small>
            <h2>The Mental Rewiring Blueprint™: A Personalised Approach</h2>
            <p>We don’t believe in temporary fixes or one-size-fits-all solutions. We offer a personalised and step-by-step mental wellness framework designed to help you understand deeper emotional patterns, build resilience and work towards meaningful, lasting change.</p>
          </div>
          <Points items={[
            ["01 · The Pattern Map", "A personalised assessment of your emotional patterns, thought processes and stress responses to uncover the deeper factors shaping how you think, feel and connect."],
            ["02 · The Body Signal Read", "Identifying stress held in the body and using simple nervous system regulation techniques to help you move from constant alertness towards a greater sense of calm and safety."],
            ["03 · The Loop Breakdown", "Identifying and breaking recurring thought patterns that fuel anxiety, withdrawal and overthinking, helping you develop healthier emotional and behavioural responses."],
            ["04 · The Trigger Map", "Understanding the roots of your emotional triggers and reactions, helping you process unresolved emotions and develop healthier ways to respond to everyday challenges."],
            ["05 · Your Personalized Reset Roadmap™", "A personalised and step-by-step roadmap that is tailored to your thought patterns, emotional needs and lifestyle, guiding you towards greater emotional balance and healthier connections."],
          ]}/>
        </div>
      </section>
      <section className={styles.approach}>
        <div className={styles.split}>
          <div>
            <small>Our Vision</small>
            <h2>Redefining the Way We Approach Mental Wellness</h2>
          </div>
          <div>
            <p>We believe that better mental well-being begins with understanding yourself at a deeper level. Too often, people struggle with overthinking, emotional exhaustion, anxiety and loneliness without understanding the patterns behind them.</p>
            <p>We envisioned a more holistic approach. Our approach looks beyond temporary coping strategies and focuses on the mind, emotions and body as interconnected parts of well-being. This vision led to the creation of Unalone and our Mental Rewiring Blueprint™.</p>
            <p>Our personalised framework is designed to help individuals understand their inner patterns, build emotional resilience and develop healthier ways of thinking, feeling and connecting. Our mission is to make meaningful mental wellness support more accessible and help people move towards a more balanced, connected and fulfilling life.</p>
          </div>
        </div>
      </section>
      <section className={`${styles.white} ${styles.approach}`} id="privacy"><div className={styles.split}>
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

