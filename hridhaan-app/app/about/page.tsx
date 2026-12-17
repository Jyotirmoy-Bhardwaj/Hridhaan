import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Hridhaan.ai is a Norway-based AI company building agentic AI infrastructure for regulated life sciences. HelixGuard is its first platform.",
};

export default function About() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">About</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>Building AI that regulated teams can examine and trust</h1></ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede" style={{ maxWidth: "58ch" }}>
              Hridhaan.ai is a Norway-based company building agentic AI
              infrastructure for regulated life sciences. Our first platform,
              HelixGuard, helps organisations review complex information,
              identify potential risks and prepare assessments supported by
              traceable evidence. We combine AI engineering, research-led
              evaluation and an understanding of the controls required in
              regulated environments.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Founders */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Founders</div></ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="founder-card">
              <div className="founder-photo">
                <Image src="/assets/pooja.png" alt="Pooja Joshi" width={180} height={180} style={{ borderRadius: "50%", objectFit: "cover" }} />
              </div>
              <div className="founder-info">
                <h3>Pooja Joshi, PhD</h3>
                <span className="founder-l">
                  <a href="https://www.linkedin.com/in/pooja-joshi-028011a3/" target="_blank" rel="noopener noreferrer">
                    LinkedIn<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3" /><path d="M4.4 3H9v4.6" /></svg>
                  </a>
                  <a href="https://scholar.google.com/citations?user=WjM1VssAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">
                    Google Scholar<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3" /><path d="M4.4 3H9v4.6" /></svg>
                  </a>
                </span>
                <p>
                  Pooja holds a PhD in Economics and has worked as a postdoctoral researcher
                  at Inland Norway University of Applied Sciences, where she taught predictive
                  analytics, machine learning and deep learning. Her earlier experience includes
                  business analysis and IT consulting across organisational and industry settings.
                  At Hridhaan.ai, she leads the design of ground-truth benchmarks and evaluation
                  methods used to assess system performance against expert-labelled decisions.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <div className="founder-card">
              <div className="founder-photo">
                <div className="founder-initials">D</div>
              </div>
              <div className="founder-info">
                <h3>Dhananjay, PhD</h3>
                <span className="founder-l">
                  <a href="https://www.linkedin.com/in/jyotirmoy-bhardwaj/" target="_blank" rel="noopener noreferrer">
                    LinkedIn<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3" /><path d="M4.4 3H9v4.6" /></svg>
                  </a>
                </span>
                <p>
                  Dhananjay holds a PhD in Artificial Intelligence from the University of Agder.
                  He has worked as an agentic AI architect at a Fortune 500 company, delivering
                  AI use cases across life sciences, energy and utilities. At Hridhaan.ai,
                  he leads the platform architecture and engineering that support the configurable
                  rule packs.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Based in Norway */}
      <section className="norway-band">
        <div className="band-bg" aria-hidden="true" />
        <div className="band-overlay" aria-hidden="true" />
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Based in Norway</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Built in Norway. Designed for Europe and beyond.</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              European data-protection expectations and deployment boundaries are
              part of our design assumptions, not an afterthought. We work with
              partners across Europe and internationally where the regulatory
              context fits.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Work with us */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Work with us</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Help shape how AI is evaluated and used in regulated life sciences</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede" style={{ maxWidth: "58ch" }}>
              We work with domain professionals, research groups and organisations
              that want to co-design, evaluate and deploy AI-assisted regulated workflows.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.14}>
            <div style={{ marginTop: "var(--s3)" }}>
              <Link href="/collaborate" className="btn">See collaboration details</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
