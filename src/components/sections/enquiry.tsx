"use client";

import { useState } from "react";

import styles from "@/app/home.module.css";

type Props = { topics: string[] };

export function Enquiry({topics}: Props) {
  const [preview, setPreview] = useState(false);
  return <form className={styles.paper} onSubmit={event => {
    event.preventDefault();
    setPreview(true);
  }} onChange={()=>setPreview(false)}>
    <h3>How can we reach you?</h3>
    <aside>Form preview only. Details won’t be sent.</aside>
    <div className={styles.fields}>
      <label>Full name<input required autoComplete="name" placeholder="Your full name"/></label>
      <label>Phone number<input required autoComplete="tel" type="tel" placeholder="+91  Mobile number"/></label>
      <label>Email address<input required type="email" autoComplete="email" placeholder="you@example.com"/></label>
      <label>Preferred contact time<select required defaultValue=""><option value="">Choose a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
    </div>
    <label>Main concern<select id="concern" required defaultValue=""><option value="">Select a concern</option>{[...topics,"I’m not sure yet","Other"].map(topic=><option key={topic}>{topic}</option>)}</select></label>
    <label>Message (optional)<textarea rows={4} placeholder="What would you like us to know?"/></label>
    <label><input required type="checkbox"/> I agree to be contacted privately regarding my enquiry.</label>
    <button className="button" type="submit">Request a private consultation</button>
    {preview && <p role="status">Preview complete. No information was sent.</p>}
  </form>;
}

