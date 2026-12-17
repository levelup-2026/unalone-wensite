import { Container } from "@/components/ui/container";

export function FounderSection() {
  return (
    <section className="section founder-section" id="founder">
      <Container className="founder-grid">
        <div className="founder-portrait" aria-label="Founder portrait placeholder">
          <div className="portrait-shape"><span>Y</span></div>
          <div className="founder-badge">Founder &amp; wellness coach</div>
        </div>
        <div className="founder-copy">
          <p className="eyebrow">Meet the founder</p>
          <h2>Guidance with a human point of view.</h2>
          <p>Founder introduction and story will appear here once the final content is provided.</p>
          <div className="founder-stats">
            <div><strong>10+</strong><span>Years of experience</span></div>
            <div><strong>1,000+</strong><span>Lives supported</span></div>
            <div><strong>100%</strong><span>Private guidance</span></div>
          </div>
        </div>
      </Container>
    </section>
  );
}
