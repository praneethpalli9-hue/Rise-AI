import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { BarChart3, Users, ShieldCheck } from "lucide-react";

const cards = [
  {
    icon: <BarChart3 size={28} />,
    title: "Markets run on data",
    description: "Execution, risk and research already rely on automation and data. AI is the next layer — turning raw information into structured intelligence that humans can act on with confidence and speed.",
  },
  {
    icon: <Users size={28} />,
    title: "The standard is being set",
    description: "Institutional desks, hedge funds and forward-thinking brokers are integrating AI into their workflows today. Firms that learn to use AI well now will define what clients expect next — and those that wait will compete on their terms.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Take hold, carefully",
    description: "RISE AI builds with validation, risk controls and human oversight at every layer. We do not move fast and break things — we move deliberately and build things that work under real market conditions, with safeguards you can trust.",
  },
];

export function ClosingCTA() {
  return (
    <section className="bg-gradient-to-br from-dark-primary to-[#0F3D3E] py-24 sm:py-28 lg:py-32">
      <Container>
        <AnimatedSection className="mb-12 text-center">
          <SectionLabel dark>THE FUTURE IS NOW</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            AI is the future. Hold it now.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-text-dark-muted">
            The shift is already under way. The question is not whether AI will transform trading — it is whether you will
            be the one using it, or the one competing against those who do. RISE AI gives you the technology, the structure
            and the support to make that shift with confidence.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <AnimatedSection key={card.title} delay={i * 0.12}>
              <div className="rounded-lg border border-card-dark-border bg-card-dark p-6 h-full">
                <div className="mb-4 text-accent-cyan">{card.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-white">{card.title}</h3>
                <p className="text-sm text-text-dark-muted">{card.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="mt-12 text-center">
          <p className="mb-6 text-lg font-medium text-white">
            Let&apos;s talk about what AI can do for your desk or platform.
          </p>
          <p className="mb-8 text-sm text-text-dark-muted">
            No commitment required. Start with a discovery conversation — we will listen to your challenges,
            map out what a solution could look like and give you an honest assessment of what AI can and cannot
            do for your specific situation.
          </p>
          <Button href="#contact" variant="primary">
            Get in touch
          </Button>
        </AnimatedSection>
      </Container>
    </section>
  );
}
