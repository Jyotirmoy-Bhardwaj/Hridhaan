import ScrollReveal from "./ui/ScrollReveal";

export default function CTA({
  title = "Live in four weeks, on your own documents",
  description = "Deployed inside your environment. Baseline measured, success criteria agreed in writing — before work begins.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="cta band band-ink">
      <div className="wrap">
        <ScrollReveal>
          <div className="eyebrow">Start here</div>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h2>{title}</h2>
        </ScrollReveal>
        <ScrollReveal delay={0.14}>
          <p>{description}</p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <a className="btn lg" href="mailto:hello@hridhaan.ai?subject=Hridhaan%20assessment%20engagement">
            Book a call
          </a>
          <p className="terms">Or write to <a href="mailto:hello@hridhaan.ai">hello@hridhaan.ai</a>.</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
