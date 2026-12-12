import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "HridhaanAI Systems builds evidence-grade AI for regulated decisions.",
};

export default function About() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">About</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>Building evidence-grade AI for regulated decisions</h1></ScrollReveal>
        </div>
      </header>

      {/* Founders */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Founders</div></ScrollReveal>

          <ScrollReveal delay={0.06}>
            <div className="founder-card">
              <div className="founder-info">
                <h3>Jyotirmoy Bhardwaj, PhD</h3>
                <span className="founder-l">
                  <a href="https://www.linkedin.com/in/jyotirmoy-bhardwaj/" target="_blank" rel="noopener noreferrer">
                    LinkedIn<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3" /><path d="M4.4 3H9v4.6" /></svg>
                  </a>
                </span>
                <p>
                  PhD in Artificial Intelligence from the University of Agder, with research
                  on multi-sensor spatio-temporal systems. Agentic AI architect with five production
                  use cases delivered across life sciences, energy, and utilities.
                  He builds the infrastructure every NeuroHelix AI rule pack runs on.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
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
                  PhD in Economics from Inland Norway University of Applied Sciences.
                  In her postdoctoral work she taught predictive analytics and machine learning,
                  and published deep learning research in IEEE Access.
                  She owns the evaluation sets every NeuroHelix AI rule pack is scored against.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Clients */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Clients</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <p className="lede" style={{ opacity: 0.5 }}>Coming soon</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Funders */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Funders</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <p className="lede" style={{ opacity: 0.5 }}>Coming soon</p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
