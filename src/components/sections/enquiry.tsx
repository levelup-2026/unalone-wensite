"use client";

import { useState } from "react";
import { submitEnquiry } from "@/app/contact/actions";
import styles from "@/app/home.module.css";

export function Enquiry() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <form method="post" className={styles.paper} onChange={() => setMessage("")} onSubmit={async event => {
      event.preventDefault();
      const form = event.currentTarget;
      setPending(true);
      setMessage("");
      try {
        const error = await submitEnquiry(new FormData(form));
        if (!error) form.reset();
        setMessage(error ?? "Thank you. Your enquiry has been received.");
      } catch {
        setMessage("We couldn’t confirm your submission. Please try again later.");
      } finally {
        setPending(false);
      }
    }}>
      <label>Name<input name="name" autoComplete="name" maxLength={100} placeholder="Your name" /></label>
      <label>Phone *<input name="phone" type="tel" autoComplete="tel" required maxLength={24} placeholder="+91  Mobile number" /></label>
      <label>Email *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
      <label className={styles.consent}>
        <input type="checkbox" name="contactConsent" value="yes" required />
        <span>I authorise Unalone &amp; its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC.</span>
      </label>
      <button className="button" type="submit" disabled={pending}>{pending ? "Submitting…" : "Submit"}</button>
      <p role="status">{message}</p>
    </form>
  );
}
