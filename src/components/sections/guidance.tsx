import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function GuidanceSection() {
  return (
    <section className="section guidance-section" id="assessment">
      <Container className="guidance-grid">
        <div>
          <SectionHeading eyebrow="Personal guidance" title="Expert guidance. Human support." description="Take the next step with support that fits your routine and goals." />
          <a className="button" href="#assessment">Start free assessment</a>
        </div>
        <div className="guidance-card card">
          <p className="eyebrow">Your health plan</p>
          <h3>Simple steps. Real support.</h3>
          {["Understand your starting point", "Create a personalised routine", "Review progress and adapt"].map((item) => (
            <div className="guidance-step" key={item}><span>✓</span><strong>{item}</strong></div>
          ))}
        </div>
      </Container>
    </section>
  );
}
