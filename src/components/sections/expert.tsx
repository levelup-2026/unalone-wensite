import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export function ExpertSection() {
  return (
    <section className="section expert-section" id="support">
      <Container className="expert-grid">
        <div className="expert-copy">
          <SectionHeading eyebrow="Expert guidance" title="Support that stays human." description="A practical plan can help, but regular guidance makes it easier to stay consistent." />
          <div className="expert-stat"><strong>1:1</strong><span>Personal support</span></div>
        </div>
        <div className="expert-card card">
          <p className="eyebrow">A balanced approach</p>
          <h3>Built around your whole life</h3>
          <ul>
            <li>Clear, practical recommendations</li>
            <li>Questions answered in plain language</li>
            <li>Progress reviewed and adjusted</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
