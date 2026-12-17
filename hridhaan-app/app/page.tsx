import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TypeWriter from "@/components/ui/TypeWriter";
import DotGrid from "@/components/ui/DotGrid";
import Walkthrough from "@/components/Walkthrough";
import CTA from "@/components/CTA";
import GapSection from "@/components/GapSection";
import SpecCards from "@/components/SpecCards";


export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-c plain">
        <div className="hero-bg" aria-hidden="true"><DotGrid /></div>
        <div className="wrap hero-wrap">
          <div className="hero-text">
            <ScrollReveal delay={0.1}>
              <h1>Helix<span className="h1-accent">Guard</span></h1>
              <p className="hero-byline">by Hridhaan.ai</p>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <p className="sub hero-desc">Intelligence you can trace. Decisions you can defend.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <p className="hero-desc2">
                HelixGuard reviews complex documents and records, surfaces
                potential risks and prepares evidence-backed assessments for
                expert review.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.28}>
              <div className="hero-proof">
                <span className="proof-label">Private deployment</span>
                <span className="proof-sep" aria-hidden="true">|</span>
                <span className="proof-label">Version-controlled rule packs</span>
                <span className="proof-sep" aria-hidden="true">|</span>
                <span className="proof-label">Human oversight</span>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.34}>
              <div className="typewriter-line"><TypeWriter /></div>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <div className="hero-cta" style={{ justifyContent: "center" }}>
                <Link className="btn lg" href="/contact">Book a discovery call</Link>
                <Link href="/product" className="btn lg ghost">Explore the platform</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="problem plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">The problem</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">
              Regulated decisions are only as strong<br />
              <span className="sec-accent">as the evidence behind them.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              Qualified reviewers often spend more time finding, comparing and
              compiling evidence than evaluating it. Documents are spread across
              systems. Regulatory frameworks change. Previous assessments can
              become outdated, and it can be difficult to reconstruct exactly
              which source, rule version and rationale informed a decision.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18}>
            <div className="page-photo">
              <img src="/assets/problem-review.jpg" alt="Reviewer working through dense printed documents at a meeting table" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* The solution */}
      <section className="plain" style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow" style={{ "--sec": "var(--blue-br)" } as React.CSSProperties}>The solution</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">
              One governed platform.<br />
              <span className="sec-accent">Multiple regulated workflows.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              HelixGuard accelerates regulated workflows &mdash; from
              biosecurity screening and clinical trials to pharmacovigilance
              and quality investigations. A single pipeline applies
              domain-specific rule packs (versioned sets of criteria configured
              for each use case), links every finding to its source
              and prepares assessments for human review.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Domains */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Domains</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Find your workflow</h2></ScrollReveal>
          <div className="domain-strip">
            <ScrollReveal>
              <Link href="/product#dual-use" className="domain-mini">
                <img src="/assets/domain-biosecurity.jpg" alt="Biosecurity & trade compliance" loading="lazy" />
                <div className="domain-mini-body">
                  <h3>Biosecurity &amp; trade compliance</h3>
                  <p>Dual-use screening and export controls.</p>
                </div>
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <Link href="/product#pharmacovigilance" className="domain-mini">
                <img src="/assets/domain-clinical.jpg" alt="Clinical & regulatory intelligence" loading="lazy" />
                <div className="domain-mini-body">
                  <h3>Clinical &amp; regulatory</h3>
                  <p>Adverse-event triage, report consistency, submission checks.</p>
                </div>
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <Link href="/product#capa" className="domain-mini">
                <img src="/assets/domain-quality.jpg" alt="Quality & risk intelligence" loading="lazy" />
                <div className="domain-mini-body">
                  <h3>Quality &amp; risk</h3>
                  <p>Investigation evidence and living risk registers.</p>
                </div>
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <Link href="/product#literature" className="domain-mini">
                <img src="/assets/domain-safety.jpg" alt="Safety intelligence" loading="lazy" />
                <div className="domain-mini-body">
                  <h3>Safety</h3>
                  <p>Continuous literature screening for signals.</p>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="statement band band-blue">
        <div className="wrap">
          <ScrollReveal><p className="big">Ask a language model twice, and you get two different answers.</p></ScrollReveal>
          <ScrollReveal delay={0.08}><p className="sub">HelixGuard returns the same evidence-linked assessment &mdash; run after run, with the trail to prove it.</p></ScrollReveal>
        </div>
      </section>

      {/* Spec cards — measurable claims */}
      <SpecCards />

      {/* The gap — illustrative internal test */}
      <GapSection />

      {/* What it produces */}
      <section id="output" className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Output</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">An assessment your team can inspect, challenge and retain</h2></ScrollReveal>
          <Walkthrough />
          <p className="mock-note">Illustrative example using publicly described policy criteria. No customer document is reproduced.</p>
        </div>
      </section>

      {/* Assurance */}
      <section id="assurance" className="plain sec-green">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Assurance</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Evaluated against your requirements. Deployed under your controls.</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              Each rule pack is built with domain experts and evaluated against labelled reference decisions. Before a pilot or production release, the parties agree the intended use, acceptance thresholds and critical criteria in writing.
            </p>
          </ScrollReveal>
          <div className="split">
            <ScrollReveal>
              <div>
                <div className="kicker">Evaluation</div>
                <h3><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4.2-4.6"/><circle cx="12" cy="17" r="1.2"/></svg> Release gate</h3>
                <p>No version ships until it clears a formal evaluation against your own past decisions:</p>
                <ul>
                  <li>Expert-agreement threshold agreed in advance</li>
                  <li>Full recall on critical criteria</li>
                  <li>Fails closed &mdash; uncertainty escalates, never clears</li>
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div>
                <div className="kicker">Deployment</div>
                <h3><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="11" height="6" rx="1.5"/><rect x="3.5" y="13.5" width="11" height="6" rx="1.5"/><path d="M6.5 7.5h.01M6.5 16.5h.01"/><path d="M18 8.5l3 1.2v3.1c0 2.3-1.3 4.3-3 5-1.7-.7-3-2.7-3-5v-3.1z"/></svg> Inside your tenant</h3>
                <p>Signed, versioned rule-pack bundles. Customer-controlled update timing.</p>
                <ul>
                  <li>Data never leaves your environment</li>
                  <li>Assessment records identify the versions used</li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
