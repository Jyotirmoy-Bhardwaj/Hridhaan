"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";

const manualSteps = [
  { icon: "\u{1F4C4}", label: "Document arrives" },
  { icon: "\u{1F9D1}‍\u{1F4BB}", label: "Expert reads manually" },
  { icon: "\u{270D}️", label: "Writes judgment" },
  { icon: "\u{1F4E4}", label: "Report filed" },
];

const aiSteps = [
  { icon: "\u{1F4C4}", label: "Document arrives" },
  { icon: "\u{1F916}", label: "Agent reads every page" },
  { icon: "⚠️", label: "Risks identified & cited" },
  { icon: "\u{1F9D1}‍⚖️", label: "Escalated to reviewer" },
  { icon: "\u{1F5C4}️", label: "Data layer: audit trail" },
  { icon: "✅", label: "Compliance check" },
  { icon: "\u{1F512}", label: "GDPR & data governance" },
];

const pipelineSteps = [
  {
    num: "01",
    title: "Deploy",
    line: "Your cloud. Your rules.",
    detail: "Azure tenancy — private endpoints, zero data egress. Other clouds on request.",
  },
  {
    num: "02",
    title: "Ingest",
    line: "Every page. Every table.",
    detail: "Full documents, not summaries. Thousands of pages in minutes.",
  },
  {
    num: "03",
    title: "Assess",
    line: "Agent identifies risk.",
    detail: "Each finding cites the rule version and the passage that triggered it. Listed agents are always flagged, regardless of model output.",
  },
  {
    num: "04",
    title: "Escalate",
    line: "Human stays in the loop.",
    detail: "Uncertainty routes to a named reviewer. The system never clears what it cannot assess.",
  },
  {
    num: "05",
    title: "Record",
    line: "Immutable audit trail.",
    detail: "Every decision, every version, every change — stored for the life of the project. E-signature and change control included.",
  },
  {
    num: "06",
    title: "Comply",
    line: "Regulation built in.",
    detail: "21 CFR Part 11, Annex 11, GDPR. Data residency enforced. No data leaves your tenancy.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">How it works</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>From manual review to agentic pipeline</h1></ScrollReveal>
          <ScrollReveal delay={0.1}><p className="lede" style={{ maxWidth: "58ch" }}>The same assessment, done differently.</p></ScrollReveal>
        </div>
      </header>

      {/* ── Side-by-side comparison ─────────────────────────────── */}
      <section className="plain">
        <div className="wrap">
          <div className="compare-grid">
            {/* Before column */}
            <ScrollReveal>
              <div className="compare-col compare-before">
                <div className="compare-label">Today</div>
                <div className="compare-steps">
                  {manualSteps.map((s, i) => (
                    <div key={i} className="compare-step">
                      <span className="compare-icon">{s.icon}</span>
                      <span className="compare-text">{s.label}</span>
                      {i < manualSteps.length - 1 && (
                        <svg className="compare-arrow" viewBox="0 0 24 24" fill="none">
                          <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  ))}
                  <div className="compare-verdict compare-verdict-slow">
                    <span className="compare-verdict-label">Weeks per document</span>
                    <span className="compare-verdict-sub">One reviewer, one perspective, no audit trail</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* After column */}
            <ScrollReveal delay={0.12}>
              <div className="compare-col compare-after">
                <div className="compare-label compare-label-ai">With NeuroHelix AI</div>
                <div className="compare-steps">
                  {aiSteps.map((s, i) => (
                    <div key={i} className="compare-step compare-step-ai">
                      <span className="compare-icon">{s.icon}</span>
                      <span className="compare-text">{s.label}</span>
                      {i < aiSteps.length - 1 && (
                        <svg className="compare-arrow" viewBox="0 0 24 24" fill="none">
                          <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                  ))}
                  <div className="compare-verdict compare-verdict-fast">
                    <span className="compare-verdict-label">Minutes per document</span>
                    <span className="compare-verdict-sub">Every finding cited, every decision auditable, GDPR enforced</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Pipeline steps ──────────────────────────────────────── */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">The pipeline</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Six stages, one tenancy</h2></ScrollReveal>

          <div className="pipeline-grid">
            {pipelineSteps.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 0.06}>
                <div className="pipeline-card">
                  <span className="pipeline-num">{s.num}</span>
                  <h3 className="pipeline-title">{s.title}</h3>
                  <p className="pipeline-line">{s.line}</p>
                  <p className="pipeline-detail">{s.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Deployment timeline ──────────────────────────────── */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Deployment</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Live in four weeks, runs continuously</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="gantt">
              <div className="gantt-header">
                <div className="gantt-label-col"></div>
                <div className="gantt-weeks gantt-weeks-5">
                  <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span><span>Ongoing</span>
                </div>
              </div>
              <div className="gantt-row">
                <div className="gantt-label-col">Configure</div>
                <div className="gantt-track gantt-track-5">
                  <div className="gantt-bar gb-1" style={{ gridColumn: "1 / 3" }}>
                    <span className="gantt-bar-text">Scope &amp; rule mapping</span>
                  </div>
                </div>
              </div>
              <div className="gantt-row">
                <div className="gantt-label-col">Deploy</div>
                <div className="gantt-track gantt-track-5">
                  <div className="gantt-bar gb-2" style={{ gridColumn: "2 / 4" }}>
                    <span className="gantt-bar-text">Infrastructure in your cloud</span>
                  </div>
                </div>
              </div>
              <div className="gantt-row">
                <div className="gantt-label-col">Validate</div>
                <div className="gantt-track gantt-track-5">
                  <div className="gantt-bar gb-3" style={{ gridColumn: "3 / 5" }}>
                    <span className="gantt-bar-text">UAT, IQ/OQ/PQ, go live</span>
                  </div>
                </div>
              </div>
              <div className="gantt-row">
                <div className="gantt-label-col">Run</div>
                <div className="gantt-track gantt-track-5">
                  <div className="gantt-bar gb-4" style={{ gridColumn: "5 / 6" }}>
                    <span className="gantt-bar-text">Product runs continuously</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── What you get ──────────────────────────────────────── */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">What you get</div></ScrollReveal>
          <div className="flow-outcomes">
            <ScrollReveal>
              <div className="flow-out">
                <span className="flow-out-num">4 weeks</span>
                <p>Fixed-scope deployment</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <div className="flow-out">
                <span className="flow-out-num">0 data egress</span>
                <p>Runs in your cloud</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.12}>
              <div className="flow-out">
                <span className="flow-out-num">Full trail</span>
                <p>Every decision auditable</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="flow-out">
                <span className="flow-out-num">GDPR</span>
                <p>Data residency enforced</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTA
        title="See it run on your own documents"
        description="Deployed inside your environment. Baseline measured, success criteria agreed in writing — before work begins."
      />
    </>
  );
}
