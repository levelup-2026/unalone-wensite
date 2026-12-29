"use client";

import { useState } from "react";
import { toast } from "sonner";
import { submitEnquiry } from "@/app/contact/actions";
import styles from "@/app/home.module.css";

export function Enquiry() {
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <form method="post" className={styles.paper} onChange={() => setSubmitted(false)} onSubmit={async event => {
      event.preventDefault();
      if (pending) return;
      const form = event.currentTarget;
      const data = new FormData(form);
      setPending(true);
      setSubmitted(false);
      try {
        const error = await submitEnquiry(data);
        if (error) {
          toast.error(error);
          return;
        }
        form.reset();
        setSubmitted(true);
        toast.success("Form submitted");
      } catch {
        toast.error("We couldn’t confirm your submission. Please try again later.");
      } finally {
        setPending(false);
      }
    }}>
      <label>Name<input disabled={pending} name="name" autoComplete="name" maxLength={100} placeholder="Your name"
        pattern={String.raw`(?!\s*[=+@\-])(?=.*\p{L}).+`} title="Enter your name or leave this field blank." /></label>
      <label>Phone *<input disabled={pending} name="phone" type="tel" autoComplete="tel" required maxLength={24} placeholder="+91  Mobile number"
        pattern={String.raw`\+?(?:[ \(\)\-]*[0-9]){7,15}[ \(\)\-]*`} title="Enter 7 to 15 digits, including your country code if applicable." /></label>
      <label>Email *<input disabled={pending} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com"
        pattern={String.raw`[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+`} title="Enter an email address like you@example.com." /></label>
      <label className={styles.consent}>
        <input disabled={pending} type="checkbox" name="contactConsent" value="yes" required />
        <span>I authorise Unalone &amp; its representatives to contact me with updates and notifications via Email/SMS/WhatsApp/Call. This will override DND/NDNC.</span>
      </label>
      <button className="button" type="submit" disabled={pending}>{pending ? "Submitting…" : "Submit"}</button>
      <div role="status">
        {submitted && <p className={styles.thanks}>Thank you for reaching out! The Unalone team has received your enquiry.</p>}
      </div>
    </form>
  );
}
