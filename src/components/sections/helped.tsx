import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function HelpedSection() {
  return (
    <section className="section helped-section">
      <Container>
        <SectionHeading eyebrow="Results" title="Progress that adds up." description="A growing community building confidence and healthier habits." align="center" />
        <div className="helped-grid">
          {[
            ["353+", "Relationship confidence"],
            ["543+", "Personal wellbeing"],
            ["391+", "Life in balance"],
          ].map(([number, label]) => (
            <article className="helped-card" key={label}>
              <div className="helped-illustration"><span /></div>
              <strong>{number}</strong>
              <h3>{label}</h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
