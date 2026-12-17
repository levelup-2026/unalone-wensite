import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function MindSection() {
  return (
    <section className="section mind-section">
      <Container>
        <SectionHeading title="Let’s talk about what’s on your mind." description="No judgment. Just a clear place to understand your situation." />
        <div className="mind-grid">
          {[
            ["01", "Prolonged stress", "Learn how stress and pressure may affect sleep, confidence and performance."],
            ["02", "Multiple concerns", "Connect the patterns behind sleep, energy, habits and wellbeing."],
            ["03", "Confidence and intimacy", "Build practical routines that support confidence and real connection."],
          ].map(([number, title, text]) => (
            <article className="mind-card" key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
