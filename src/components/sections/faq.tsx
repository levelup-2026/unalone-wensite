"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const faqs = [
  ["What is the support process?", "Add the complete answer here."],
  ["How is the plan personalised?", "Add the complete answer here."],
  ["Is my information private?", "Add the complete answer here."],
  ["How soon can I start?", "Add the complete answer here."],
];

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section faq-section" id="faq">
      <Container className="faq-grid">
        <SectionHeading eyebrow="Questions" title="Frequently asked questions." description="A few answers to help you feel comfortable about the next step." />
        <div className="faq-list">
          {faqs.map(([question, answer], index) => (
            <article className={open === index ? "faq-item open" : "faq-item"} key={question}>
              <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                <span>{question}</span><span className="faq-plus">{open === index ? "−" : "+"}</span>
              </button>
              {open === index ? <p>{answer}</p> : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
