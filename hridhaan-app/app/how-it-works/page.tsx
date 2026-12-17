"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";
import NorwayBand from "@/components/NorwayBand";

const manualSteps = [
  { icon: "\u{1F4C4}", label: "Document arrives" },
  { icon: "\u{1F9D1}‍\u{1F4BB}", label: "Reviewer searches and reads" },
  { icon: "\u{270D}️", label: "Interprets criteria, assembles evidence" },
  { icon: "\u{1F4E4}", label: "Decision filed, limited traceability" },
];

const aiSteps = [
  { icon: "\u{1F4C4}", label: "Document ingested from agreed source" },
  { icon: "\u{1F916}", label: "Pipeline parses full document set" },
  { icon: "\u{1F50D}", label: "Rule pack identifies criteria with linked evidence" },
  { icon: "⚠️", label: "Uncertainty escalated to people" },
  { icon: "\u{1F9D1}‍⚖️", label: "Assessment prepared for reviewer" },
  { icon: "✅", label: "Reviewer actions and versions recorded" },
];

const pipelineSteps = [
  {
    num: "01",
    title: "Deploy",
    line: "Customer cloud environment.",
    detail: "Configure the platform in the agreed customer cloud environment, including network, identity and security boundaries.",
  },
  {
    num: "02",
    title: "Ingest",
    line: "Files, records and data feeds.",
    detail: "Process the agreed file types, records and sources — SharePoint, Salesforce, SAP, safety databases — via standard Azure connectors; extract structure and relevant content.",
  },
  {
    num: "03",
    title: "Assess",
    line: "Rule-pack assessment.",
    detail: "Apply the configured, dated rule pack and identify relevant criteria. Each finding is linked to supporting source material.",
  },
  {
    num: "04",
    title: "Escalate",
    line: "Human review.",
    detail: "Route uncertainty, low-confidence cases and mandatory review triggers to the designated reviewer.",
  },
  {
    num: "05",
    title: "Record",
    line: "Versioned audit trail.",
    detail: "Retain the assessment versions, source references, rule-pack versions and reviewer actions in the configured audit trail.",
  },
  {
    num: "06",
    title: "Operate",
    line: "Governance and operations.",
    detail: "Integrate with agreed systems and procedures, then monitor, evaluate and manage changes under the deployment’s governance model.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">How it works</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>Weeks of manual review become minutes per document &mdash; with full traceability.</h1></ScrollReveal>
          <ScrollReveal delay={0.1}><p className="lede" style={{ maxWidth: "58ch" }}>One governed pipeline accelerates assessments across biosecurity, clinical, quality and safety workflows. Everything stays inside your deployment boundary. Findings are linked to evidence. Uncertainty is routed to people.</p></ScrollReveal>
          <ScrollReveal delay={0.16}>
            <div className="page-photo">
              <img src="/assets/lab-workflow.jpg" alt="Scientist working at an automated laboratory workstation" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </header>

      {/* Based in Norway */}
      <NorwayBand />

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
                    <span className="compare-verdict-sub">Single reviewer, limited traceability</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* After column */}
            <ScrollReveal delay={0.12}>
              <div className="compare-col compare-after">
                <div className="compare-label compare-label-ai">With HelixGuard</div>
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
                    <span className="compare-verdict-sub">Every finding cited, uncertainty escalated, versions recorded</span>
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
          <ScrollReveal delay={0.06}><h2 className="sec">Six stages, one governed deployment</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              Under the hood, HelixGuard runs agentic pipelines &mdash; AI steps
              that read, assess and prepare work &mdash; governed so that people
              hold sign-off authority at every decision point.
            </p>
          </ScrollReveal>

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
          <ScrollReveal delay={0.06}><h2 className="sec">Typical pilot timeline</h2></ScrollReveal>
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
                <div className="gantt-label-col">Evaluate</div>
                <div className="gantt-track gantt-track-5">
                  <div className="gantt-bar gb-3" style={{ gridColumn: "3 / 5" }}>
                    <span className="gantt-bar-text">Pilot runs against agreed acceptance criteria</span>
                  </div>
                </div>
              </div>
              <div className="gantt-row">
                <div className="gantt-label-col">Production</div>
                <div className="gantt-track gantt-track-5">
                  <div className="gantt-bar gb-4" style={{ gridColumn: "5 / 6" }}>
                    <span className="gantt-bar-text">Validation &amp; go-live with your QA</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.14}>
            <p className="note-sm" style={{ marginTop: "var(--s3)" }}>
              Production validation (UAT, IQ/OQ/PQ) is scoped with your quality
              team and follows your validation procedures &mdash; its timeline
              depends on your SOPs and intended use.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CTA
        title="Bring your workflow. See the speed difference."
        description="Book a technical discovery call to review your process, deployment environment and evaluation requirements."
      />
    </>
  );
}
