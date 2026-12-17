import Link from "next/link";
import styles from "@/app/home.module.css";

const questions = [
  ["Is Unalone a credible mental wellness platform?", "Unalone brings together a holistic and personalised approach to mental well-being. Featured on Forbes and Josh Talks, and honoured by the Government of India, it aims to make mental wellness support more accessible."],
  ["What is the Mental Rewiring Blueprint™?", "It is a personalised roadmap designed around your emotional and behavioural patterns. It helps you understand recurring challenges and work towards healthier responses."],
  ["How does Unalone's holistic approach work?", "Our approach brings together identity and mental rewiring, emotional reconditioning, somatic practices and nervous system regulation. Each element focuses on a different aspect of mental and emotional well-being."],
  ["Who conducts the coaching sessions?", "Sessions are guided by advanced and certified mental and behavioural coaches. The aim is to provide personalised guidance based on your individual needs and challenges."],
  ["How long does each session take?", "Session duration depends on the type of coaching and your individual requirements. Your programme details will be shared before you begin."],
  ["How soon can I expect to notice changes?", "Progress is different for everyone and depends on individual circumstances and consistency. Unalone focuses on helping you build meaningful and sustainable changes rather than promising overnight results."],
  ["Are my personal details and conversations kept confidential?", "Your privacy matters to us. We handle personal information and coaching conversations with utmost confidentiality and care that is in accordance with Unalone's privacy policy."],
  ["What kind of support will I receive between sessions?", "Unalone emphasises continued guidance and accountability throughout your journey. The support structure is designed to help you stay engaged with your personalised plan."],
  ["Is Unalone a replacement for therapy or professional mental health treatment?", "No. Unalone provides mental wellness coaching and personal development support, not clinical diagnosis or treatment. It is not a substitute for therapy, psychiatric care or other professional medical support."],
];

export function WellnessFaq({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="faq">
      <div className={styles.questions}>
        <div>
          <Heading>Frequently Asked Questions (FAQs)</Heading>
          <p>Get answers to your most common questions about Unalone, our holistic approach to mental well-being and how our personalised coaching works.</p>
          <Link className="button" href="/contact">Book Your Free Consultation</Link>
        </div>
        <div>
          {questions.map(([question, answer], i) => (
            <details key={question} name="wellness" open={i === 0}>
              <summary>{i + 1}. {question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
