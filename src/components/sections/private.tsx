import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

export function PrivateSection() {
  return (
    <section className="section private-section">
      <Container className="private-grid">
        <div className="private-image" aria-label="Private and personal support">
          <div className="privacy-badge"><Icon name="shield" /><span>Private by design</span></div>
        </div>
        <div>
          <p className="eyebrow">Discreet support</p>
          <h2>Personal support. Complete privacy.</h2>
          <p>Access help in a calm, confidential and judgement-free environment.</p>
          <ul className="check-list">
            <li><Icon name="check" size={18} /> Private conversations</li>
            <li><Icon name="check" size={18} /> Personal recommendations</li>
            <li><Icon name="check" size={18} /> Flexible support</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
