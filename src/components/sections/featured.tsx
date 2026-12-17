import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const publications = ["Media partner", "Media partner", "Media partner", "Media partner", "Media partner", "Media partner"];

export function FeaturedSection() {
  return (
    <section className="section featured-section" aria-label="Featured publications">
      <Container>
        <SectionHeading eyebrow="As featured on" title="Recognised in the press." align="center" />
        <div className="publication-grid">
          {publications.map((publication) => <div className="publication" key={publication}>{publication}</div>)}
        </div>
      </Container>
    </section>
  );
}
