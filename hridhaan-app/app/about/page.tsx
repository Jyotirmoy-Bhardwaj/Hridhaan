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
                  PhD in Economics. Postdoctoral researcher at Inland Norway University
                  of Applied Sciences, where she taught predictive analytics, machine learning,
                  and deep learning. Previously a business analyst in IT consulting, enabling
                  digital transformation across organisations in diverse verticals.
                  She owns the evaluation sets every NeuroHelix AI rule pack is scored against.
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
                  PhD in Artificial Intelligence from the University of Agder.
                  Previously agentic AI architect at a Fortune 500 company, delivering use cases
                  across life sciences, energy, and utilities for clients in diverse verticals.
                  He builds the infrastructure every NeuroHelix AI rule pack runs on.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Advisory board */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Advisory board</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Domain expertise across the stack</h2></ScrollReveal>

          <div className="advisor-grid">
            <ScrollReveal delay={0.08}>
              <div className="advisor-card">
                <div className="advisor-avatar">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="24" cy="18" r="8" /><path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16" /></svg>
                </div>
                <h3>Regulatory Affairs Advisor</h3>
                <p className="advisor-spec">EMA / FDA submissions, GxP validation, 21 CFR Part 11</p>
                <span className="advisor-status">Joining soon</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="advisor-card">
                <div className="advisor-avatar">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="24" cy="18" r="8" /><path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16" /></svg>
                </div>
                <h3>Biosecurity &amp; Dual-Use Expert</h3>
                <p className="advisor-spec">Dual-use research policy, select agent oversight, national security frameworks</p>
                <span className="advisor-status">Joining soon</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="advisor-card">
                <div className="advisor-avatar">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="24" cy="18" r="8" /><path d="M8 42c0-8.8 7.2-16 16-16s16 7.2 16 16" /></svg>
                </div>
                <h3>AI / ML Engineer</h3>
                <p className="advisor-spec">NLP, document understanding, retrieval-augmented generation, evaluation pipelines</p>
                <span className="advisor-status">Joining soon</span>
              </div>
            </ScrollReveal>
          </div>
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
