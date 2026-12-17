import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="section final-cta">
      <Container className="final-cta-inner">
        <div>
          <p className="eyebrow">Take the first step</p>
          <h2>You don’t have to figure it out alone.</h2>
          <p>Start with a private assessment and get a clearer path forward.</p>
        </div>
        <Button href="#assessment">Start free assessment</Button>
      </Container>
    </section>
  );
}
