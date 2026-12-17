import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

export function ConversationSection() {
  return (
    <section className="section conversation-section">
      <Container className="conversation-grid">
        <div>
          <p className="eyebrow">Private conversations</p>
          <h2>Meet the team.</h2>
          <p>Real support from people who listen, explain clearly and help you move forward.</p>
        </div>
        <div className="team-card card">
          <div className="team-avatar"><Icon name="chat" size={32} /></div>
          <strong>Health support team</strong>
          <p>Get a clear answer and a plan for what to do next.</p>
        </div>
      </Container>
    </section>
  );
}
