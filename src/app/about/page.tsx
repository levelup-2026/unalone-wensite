import Link from "next/link";
import styles from "@/app/home.module.css";
import Image from "next/image";
import secondFounderPhoto from "../../../public/founder-2.jpeg";
import founderPhoto from "../../../public/unalone-funnel/04-hero.jpg";
import { MediaStrip } from "@/components/sections/media-strip";
import about from "./about.module.css";
import { Icon } from "@/components/ui/icon";

export const metadata = { title: "About Us | Unalone" };

const team = [
  { role: "Wellness coach", photo: "/team/wellness.webp", position: "35% 24%" },
  { role: "Lifestyle coach", photo: "/Lifestyle%20coach.PNG", position: "50% 0%" },
  { role: "Care coordinator", photo: "/team/care-coordinator.webp", position: "50% 50%" },
  { role: "Client support", photo: "/team/client-support.webp", position: "50% 0%" },
];

export default function AboutPage() {
  return (
    <>
      <section id="about"><div>
        <small>About Unalone</small>
        <h1>Redefining the Way We Approach Mental Well-Being</h1>
        <div className={about.story}>
          <p>Unalone was founded by Agam Kakkar and Chetan Arora with a mission to make holistic mental wellness more accessible and help individuals understand the deeper patterns behind their emotional struggles. Our personalised and structured approach combines mental rewiring, emotional reconditioning and nervous system-focused practices to support meaningful change.</p>
          <p>We believe mental well-being goes beyond temporary coping strategies. It begins with self-understanding, consistency and the right guidance. Through our Mental Rewiring Blueprint™, we aim to help people build emotional resilience, healthier connections and a more balanced relationship with themselves.</p>
        </div>
        <div className={about.values}>
          <article>
            <h2>Your Privacy, Our Priority</h2>
            <p>Your personal experiences and conversations are handled with care and confidentiality.</p>
          </article>
          <article>
            <h2>Growth Through Guidance</h2>
            <p>Receive personalised guidance and continued support throughout your mental wellness journey.</p>
          </article>
        </div>
      </div></section>
      <section className={styles.tint}><div className={about.media}>
        <h2>Media Highlights</h2>
        <p>Recognised for advancing a holistic approach to mental well-being.</p>
        <div className={about.scroll} tabIndex={0} role="region" aria-label="Media logos">
          <MediaStrip />
        </div>
        <p>Featured across prominent media platforms for our approach to mental wellness.</p>
      </div></section>
      <section><div>
        <h3>Meet the team</h3>
        <div className={styles.team}>
          {team.map(({ role, photo, position }) => (
            <article key={role}>
              <Image className={styles.teamPhoto} src={photo} alt=""
                width={640} height={800} style={{ objectPosition: position }} />
              <h3>{role}</h3>
            </article>
          ))}
        </div>
      </div></section>
      <section id="founder"><div className={`${styles.profile} ${about.founderCard}`}>
        <div className={about.portraits}>
          <Image
            src={founderPhoto}
            alt="Founder seated behind a laptop beside a garden window"
            className={about.founderPhoto}
            sizes="(max-width: 900px) 43vw, 260px"
          />
          <Image
            src={secondFounderPhoto}
            alt="Portrait of the other Unalone founder"
            className={about.founderPhoto}
            sizes="(max-width: 900px) 43vw, 260px"
          />
        </div>
        <div><small>Founders · Unalone</small><h2>Chetan Arora &amp; Agam Kakkar</h2>
        <p className={styles.lead}>No one should feel they have to face these concerns alone.</p>
        <p>It can take a long time to put a private worry into words. We wanted to make that first conversation easier, even if it starts with “I don’t know how to explain this.”</p></div>
      </div></section>
      <section id="guide" className={styles.tint}><div><small>Your guide</small><h2>Expert guidance. Human support.</h2>
        <div className={styles.guide}><Image className={styles.portrait} src="/team/wellness.webp" width={800} height={727} alt="Wellness coach" /><div><h3>Your wellness coach</h3>
        <p>Bring a question or a goal. Your coach will help you choose something manageable to try between conversations.</p>
        {["Private one-to-one support","Personalised guidance","Progress check-ins"].map(t=><strong key={t}><Icon name="check" size={18}/>{t}</strong>)}
        <Link className="button" href="/contact">Ask about coaching</Link></div></div>
      </div></section>
    </>
  );
}

