import { MediaStrip } from "@/components/sections/media-strip";
import Image from "next/image";
import Link from "next/link";
import { ImageCarousel } from "@/components/sections/image-carousel";
import { WellnessFaq } from "@/components/sections/wellness-faq";
import { Icon } from "@/components/ui/icon";
import styles from "./home.module.css";

const audit = "https://unalonehealth.com/call";
const pillars = [
  ["Holistic Mental Wellness", "Mind, emotions and body-focused approach"],
  ["Personalised Mental Rewiring", "A blueprint tailored to your needs"],
  ["Continuous Coach Support", "Guidance and accountability throughout your journey"],
];
const impact = [
  ["1,000+", "gain better control over overthinking and emotional patterns."],
  ["850+", "develop greater emotional awareness and resilience."],
  ["650+", "build healthier relationships and meaningful connections."],
];

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.split}>
          <div>
            <h1>Transform Your Mental Well-Being and Take Back Control of Your Life.</h1>
            <p className={styles.lead}>A Holistic Approach to Better Mental Well-Being.</p>
            <p>Unalone assists people navigate mental health challenges by addressing deeper emotional and behavioural patterns through a personalised and holistic approach to mental well-being.</p>
            <div className={styles.actions}>
              <a className="button" href={audit}>Book Your 60-Minute Deep Mind Audit Call</a>
              <Link className="button button-secondary" href="/approach">Understand Our Process</Link>
            </div>
          </div>
          <Image className={styles.heroPhoto} src="/unalone-hero.jpg" alt="Unalone coach working at a laptop" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 460px" loading="eager" />
        </div>
      </section>

      <section>
        <div className={styles.split}>
          <div>
            <p className={styles.lead}>Featured on <strong>Forbes and Josh Talks</strong>, and honoured by the <strong>Government of India</strong>, Unalone brings a holistic approach to mental well-being.</p>
            <p>Our <strong>Mental Rewiring Blueprint™</strong>, shaped by the experiences of over 2,500+ people, helps address overthinking, panic-related struggles and unresolved emotional patterns.</p>
            <p>Take your first step towards greater emotional balance and lasting well-being!!!</p>
            <Link className="button" href="/about#founder">Meet The Founders</Link>
          </div>
          <div className={styles.founders}>
            <article><h3>Yash Vardhan Singh</h3><p>Elevating Mental Well-Being Holistically</p></article>
            <article><h3>Agam Kakkar</h3><p>Empowering Minds Through Mental Rewiring</p></article>
          </div>
        </div>
      </section>

      <section className={styles.tint}>
        <div className={styles.impact}>
          <div className={styles.total}>
            <h2>
              <strong>2500<span>+</span></strong>{" "}
              Lives <em>(&amp; counting)</em>
            </h2>
            <p>positively impacted through holistic mental wellness</p>
          </div>
          <div className={styles.pillars}>
            {pillars.map(([title, text], i) => (
              <article key={title}>
                <span><Icon name={i === 0 ? "heart" : i === 1 ? "steps" : "chat"} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <MediaStrip />
      <section><div>
        <h2>We have helped….</h2>
        <div className={styles.three}>
          {impact.map(([count, text]) => (
            <article className={styles.paper} key={count}>
              <h3><span className={styles.count}>{count}</span> people</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <a href={audit} className="button">Reclaim Your Mental Wellness</a>
      </div></section>

      <section className={styles.white}>
        <div className={styles.split}>
          <div>
            <h2>Your Mental Health MATTERS</h2>
            <p className={styles.lead}>Overthinking, anxiety and emotional struggles can make everyday life overwhelming. Unalone helps you understand your emotions, find balance and move towards better mental well-being.</p>
            <p>You deserve to understand your emotions, break free from recurring patterns and build the inner resilience to face life&apos;s challenges with greater confidence, clarity and balance.</p>
          </div>
          <div className={styles.strength}>
            <small><span aria-hidden="true">⭐</span>DISCOVER YOUR INNER STRENGTH</small>
            <h3>What if you could experience…</h3>
            <ul>
              <li>Greater emotional balance, freedom from constant overthinking, and a deeper understanding of yourself</li>
              <li>Building healthier relationships and developing inner resilience</li>
              <li>Everyday life with greater clarity and confidence.</li>
            </ul>
          </div>
        </div>
      </section>

      <ImageCarousel />
      <section className={styles.tint}><div>
        <h2>Lasting Change?....Absolutely.</h2>
        <p className={styles.summary}>We believe meaningful mental well-being begins with understanding the root of your struggles. Our personalized approach combines mental rewiring, emotional reconditioning and nervous system-focused practices. This journey has already benefited over 2,500 people.</p>
        <a className="button" href={audit}>Take the First Step</a>
      </div></section>
      <WellnessFaq />
    </>
  );
}


