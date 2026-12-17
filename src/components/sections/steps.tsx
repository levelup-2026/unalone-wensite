import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";

const steps = [
  { icon: "steps" as const, title: "Start with clarity", text: "Understand what is happening and why, with a private, structured assessment." },
  { icon: "heart" as const, title: "Get the right plan", text: "Follow practical guidance built around your body, habits and goals." },
  { icon: "chat" as const, title: "Stay supported", text: "Get ongoing expert guidance and adapt your plan as life changes." },
];

export function StepsSection() {
  return (
    <section className="section steps-section" id="approach">
      <Container>
        <SectionHeading eyebrow="A better path" title="Small steps. A plan that fits your life." description="Simple, structured support without confusing routines or one-size-fits-all advice." />
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.title}>
              <div className="step-icon"><Icon name={step.icon} /></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
