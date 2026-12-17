import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function Hero() {
  return (
    <section className="hero">
      <Container className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">Personalised support</p>
          <h1>Feel more present.<br />Live more fully.</h1>
          <p>A private, practical path designed around you.</p>
          <div className="hero-actions">
            <Button href="#assessment">Start free assessment</Button>
            <a className="text-link" href="#founder">Meet the founder <Icon name="arrow" size={18} /></a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Personalised health support">
          <div className="hero-orb">
            <span className="orb-ring" />
            <div className="orb-card">
              <small>MY HEALTH PLAN</small>
              <strong>Built around you</strong>
              <div className="plan-line"><span /></div>
              <div className="plan-line"><span /></div>
              <div className="plan-line short"><span /></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
