import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function AssessmentSection() {
  return (
    <section className="section assessment-section" id="assessment">
      <Container className="assessment-grid">
        <div>
          <p className="eyebrow">Your next step</p>
          <h2>You’re not meant to do this alone.</h2>
          <p>Get a clear starting point with a private assessment and guidance that reflects your goals.</p>
          <Button href="#">Take the free assessment</Button>
        </div>
        <div className="assessment-card card">
          <div className="assessment-top">
            <span className="avatar">A</span>
            <div><strong>Your assessment</strong><small>About 5 minutes</small></div>
          </div>
          {["Your goals", "Daily routines", "What you have tried"].map((item) => (
            <label className="assessment-option" key={item}><span>{item}</span><Icon name="check" size={17} /></label>
          ))}
        </div>
      </Container>
    </section>
  );
}
