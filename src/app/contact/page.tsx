import styles from "@/app/home.module.css";
import { Icon } from "@/components/ui/icon";
import { Enquiry } from "@/components/sections/enquiry";
import { topics } from "@/app/topics";

export const metadata = { title: "Contact Us | Unalone" };

export default function ContactPage() {
  return (
    <>
      <section id="consult"><div className={styles.contact}>
        <div><small>Your next step, in confidence</small><h1>Take the first private step</h1><p className={styles.lead}>Choose how and when you’d like to be contacted.</p>
        <div className={styles.tint}><Icon name="shield"/><h3>Keep personal details to a minimum.</h3><p>Please leave out medical records and sensitive health information.</p></div><aside>For adults aged 18+.</aside></div>
        <Enquiry topics={topics}/>
      </div></section>
    </>
  );
}

