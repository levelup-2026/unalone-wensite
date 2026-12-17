import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProgressSection() {
  return (
    <section className="section progress-section" id="stories">
      <Container>
        <SectionHeading eyebrow="Real progress" title="Small changes. Meaningful difference." description="A structured plan helps you build momentum one day at a time." />
        <div className="progress-grid">
          {[
            ["01", "Build consistency", "Create habits that are practical and sustainable."],
            ["02", "Notice patterns", "Understand what helps and what gets in the way."],
            ["03", "Improve over time", "Adjust your plan as your needs and confidence change."],
          ].map(([number, title, text]) => (
            <article className="progress-card" key={number}>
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
