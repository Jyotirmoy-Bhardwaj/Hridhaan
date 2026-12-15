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
                  She designs the ground-truth benchmarks that measure whether NeuroHelix AI gets it right.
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

      {/* Join our mission */}
      <section className="join-mission" style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Work with us</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">We&rsquo;re building the advisory board</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede" style={{ maxWidth: "58ch" }}>
              We&rsquo;re looking for domain experts who want to shape how AI is used in
              regulated life sciences &mdash; not as employees, but as collaborators
              who help set the direction and share in what we build.
            </p>
          </ScrollReveal>

          <div className="advisor-grid">
            <ScrollReveal delay={0.14}>
              <div className="advisor-card">
                <div className="advisor-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="10" width="36" height="28" rx="3" /><path d="M6 18h36" /><path d="M16 26h8M16 32h16" /></svg>
                </div>
                <h3>Regulatory affairs</h3>
                <p className="advisor-spec">EMA or FDA submission experience. You know what auditors actually look for.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="advisor-card">
                <div className="advisor-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4v8M4 24h8M36 24h8M24 36v8" /><circle cx="24" cy="24" r="10" /><path d="M18 24a6 6 0 0 1 12 0" /></svg>
                </div>
                <h3>Biosecurity &amp; dual-use</h3>
                <p className="advisor-spec">Dual-use research policy, oversight frameworks, or national security background.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <div className="advisor-card">
                <div className="advisor-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 34V22l10-10 10 10v12" /><path d="M20 34v-8h8v8" /><path d="M4 44h40" /></svg>
                </div>
                <h3>Pharma / biotech</h3>
                <p className="advisor-spec">Drug safety, pharmacovigilance, or clinical operations. You&rsquo;ve lived the process we&rsquo;re automating.</p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.3}>
            <div className="join-cta">
              <p className="join-offer"><strong>What we offer:</strong> co-authorship on published benchmarks, meaningful input into the product roadmap, and a seat at the table for a product entering a space with no incumbent.</p>
              <a href="mailto:hello@hridhaan.ai" className="btn">Get in touch</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
