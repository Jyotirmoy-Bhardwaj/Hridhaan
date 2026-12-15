import Link from "next/link";
import ScrollReveal from "./ui/ScrollReveal";

export default function CTA({
  title = "See the speed difference on your own workflow.",
  description = "Book a short discovery call — we review your process, agree success criteria and scope a pilot.",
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
          <div className="cta-actions">
            <Link className="btn lg" href="/contact">
              Book a discovery call
            </Link>
            <Link href="/product" className="btn lg ghost">Explore the platform</Link>
          </div>
          <p className="terms">Or write to <a href="mailto:pooja@hridhaan.ai">pooja@hridhaan.ai</a>.</p>
        </ScrollReveal>
      </div>
    </section>
  );
}
