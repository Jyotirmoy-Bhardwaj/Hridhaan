import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TypeWriter from "@/components/ui/TypeWriter";
import DotGrid from "@/components/ui/DotGrid";
import Walkthrough from "@/components/Walkthrough";
import CTA from "@/components/CTA";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import GapSection from "@/components/GapSection";
import SpecCards from "@/components/SpecCards";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-c plain">
        <div className="wrap hero-wrap">
          <div className="hero-text">
            <ScrollReveal delay={0.1}>
              <h1>Neuro<span className="h1-accent">Helix</span> AI</h1>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <p className="sub hero-desc">Agentic AI infrastructure for regulated life sciences.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="typewriter-line"><TypeWriter /></div>
            </ScrollReveal>
          </div>
          <div className="hero-symbol">
            <DotGrid />
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="trust-strip">
        <div className="wrap">
          <div className="trust-label">Built with</div>
          <div className="trust-logos">
            <div className="trust-logo-placeholder">Microsoft Azure</div>
            <div className="trust-logo-placeholder">University of Agder</div>
            <div className="trust-logo-placeholder">Inland Norway University</div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="problem plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">The problem</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">
              Risk assessment is slow<br />
              <span className="sec-accent">because evidence assembly is manual.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              Experts spend days reading documents and compiling proof &mdash; not making the decision.
              When regulations change, every past assessment needs re-checking by hand.
              A project that was clear at approval can drift into risk years later, and nobody is watching.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Spec cards — measurable claims */}
      <SpecCards />

      {/* The gap — real engagement numbers */}
      <GapSection />

      {/* What it produces */}
      <section id="output" className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Output</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">A complete assessment, end to end</h2></ScrollReveal>
          <Walkthrough />
          <p className="mock-note">Illustrative example using publicly described policy criteria. No customer document is reproduced.</p>
        </div>
      </section>

      {/* Architecture — supporting detail, not the headline */}
      <section id="architecture" className="plain" style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow" style={{ "--sec": "var(--blue-br)" } as React.CSSProperties}>Architecture</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Your documents never leave your tenant</h2></ScrollReveal>
          <ScrollReveal delay={0.1}><p className="lede">Every input is pinned and versioned — the same document returns the same assessment, years later.</p></ScrollReveal>
          <ScrollReveal delay={0.16}><ArchitectureDiagram /></ScrollReveal>
        </div>
      </section>

      {/* Assurance */}
      <section id="assurance" className="plain sec-green">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Assurance</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Validated before it ships. Deployed where your data already lives.</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              Every rule pack is built with domain experts and scored against their labelled decisions &mdash; not ours.
            </p>
          </ScrollReveal>
          <div className="split">
            <ScrollReveal>
              <div>
                <div className="kicker">Evaluation</div>
                <h3><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4.2-4.6"/><circle cx="12" cy="17" r="1.2"/></svg> Release gate</h3>
                <p>No version ships until it clears a formal evaluation against your own past decisions:</p>
                <ul>
                  <li>Expert-consensus agreement at a threshold set in writing</li>
                  <li>Full recall on critical criteria</li>
                  <li>Deterministic output across re-runs</li>
                  <li>Fails closed &mdash; uncertainty escalates, never clears</li>
                  <li>Validation documentation generated with every release</li>
                </ul>
                <p className="note-sm">Recall targets are agreed first. Time savings are whatever remains once they are met.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div>
                <div className="kicker">Deployment</div>
                <h3><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="11" height="6" rx="1.5"/><rect x="3.5" y="13.5" width="11" height="6" rx="1.5"/><path d="M6.5 7.5h.01M6.5 16.5h.01"/><path d="M18 8.5l3 1.2v3.1c0 2.3-1.3 4.3-3 5-1.7-.7-3-2.7-3-5v-3.1z"/></svg> Inside your tenant</h3>
                <p>Rule packs ship as signed, versioned bundles &mdash; standard enterprise software delivery.</p>
                <ul>
                  <li>Documents never leave your environment</li>
                  <li>You control when versions update; each assessment records which version ran</li>
                  <li>Air-gapped packages available where nothing outbound is permitted</li>
                  <li>Runs on Azure infrastructure already in place; other clouds on request</li>
                </ul>
                <p className="note-sm">Connector work and validation support are scoped and priced separately, agreed before work begins.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="statement band band-blue">
        <div className="wrap">
          <ScrollReveal><div className="mark">Why this matters</div></ScrollReveal>
          <ScrollReveal delay={0.08}><p className="big">New models commoditise reasoning, not evidence.</p></ScrollReveal>
          <ScrollReveal delay={0.14}><p className="sub">No model can tell you which rulebook version applied, or carry a named person&rsquo;s signature.</p></ScrollReveal>
        </div>
      </section>

      {/* Expert quote */}
      <section className="quote-block plain">
        <div className="wrap">
          <ScrollReveal>
            <blockquote className="expert-quote">
              <p>&ldquo;Placeholder for a quote from a domain expert, regulatory advisor, or early adopter endorsing the approach.&rdquo;</p>
              <footer className="expert-attr">
                <div className="expert-avatar-placeholder">?</div>
                <div>
                  <cite className="expert-name">Expert Name</cite>
                  <span className="expert-role">Role, Organisation</span>
                </div>
              </footer>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* News / updates */}
      <section className="plain" style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">News &amp; updates</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Latest from Hridhaan.ai</h2></ScrollReveal>
          <div className="news-grid">
            <ScrollReveal>
              <div className="news-card">
                <span className="news-date">Coming soon</span>
                <h3 className="news-title">HelixGuard benchmark results</h3>
                <p className="news-desc">Performance on a public dual-use biosecurity corpus, compared with expert consensus.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <div className="news-card">
                <span className="news-date">Coming soon</span>
                <h3 className="news-title">Why risk assessment fails at scale</h3>
                <p className="news-desc">A short paper on the evidence-assembly bottleneck in regulated life sciences.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <div className="news-card">
                <span className="news-date">Coming soon</span>
                <h3 className="news-title">Hridhaan.ai at [Conference]</h3>
                <p className="news-desc">Live demo of NeuroHelix AI on a 200-page regulatory submission.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
