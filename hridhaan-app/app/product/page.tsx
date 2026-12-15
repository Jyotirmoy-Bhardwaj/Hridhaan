import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Product",
  description:
    "NeuroHelix AI: eight rule packs on one engine — biosecurity screening, export control, pharmacovigilance, clinical study reports, regulatory submissions, quality investigations, risk registers, and literature monitoring.",
};

const products = [
  {
    id: "dual-use",
    idx: "RULE PACK 01",
    title: "HelixGuard",
    subtitle: "Dual-use risk screening for research proposals",
    intro: "Screens research proposals for biosecurity and dual-use risk — before and after funding is committed.",
    items: [
      "Reads proposals, protocols, and annexes in full — not just titles and abstracts",
      "Assesses against US DURC, pandemic-potential criteria, EU dual-use regulation, and Australia Group lists",
      "Any document naming a listed agent is always flagged for human review, regardless of model output",
      "Flags each criterion touched with the passage that triggered it",
      "Re-assesses each project when new reports arrive and records what changed, and why",
      "Routes low-confidence items to human review with a drafted memo",
    ],
    outcome: "Coverage can extend from a shortlist to the full portfolio. Each decision carries its own evidence, and risk is tracked over the life of the project.",
  },
  {
    id: "export-control",
    idx: "RULE PACK 02",
    title: "HelixGate",
    subtitle: "Export control screening for technical content",
    intro: "Screens technical content and intangible transfers against export control lists, recording which dated version applied.",
    items: [
      "Reads collaboration agreements, manuscripts, technical exchanges, and transfer packages",
      "Assesses against EU 2021/821 Annex I and underlying regime lists",
      "Records the list version in force at screening — defensible years later",
      "Flags intangible transfer: the least-tooled, highest-volume part of the regulation",
    ],
    outcome: "Screening covers technical content, not only catalogued goods, and records which list version was checked against.",
  },
  {
    id: "pharmacovigilance",
    idx: "RULE PACK 03",
    title: "HelixSignal",
    subtitle: "Adverse event triage and narrative drafting",
    intro: "Triages adverse event cases and drafts the narrative inside a validated environment with change control.",
    items: [
      "Ingests case intake from the safety database and source documents",
      "Assesses seriousness and expectedness against reference safety information",
      "Suggests MedDRA coding and detects duplicates with cited evidence",
      "Drafts the narrative, writes back with e-signature and audit trail",
    ],
    outcome: "Case handling time is reduced, measured against existing internal benchmarks.",
  },
  {
    id: "csr",
    idx: "RULE PACK 04",
    title: "HelixStudy",
    subtitle: "Clinical study report consistency checking",
    intro: "Reviews clinical study reports against ICH E3 and the protocol, flagging inconsistencies before the agency does.",
    items: [
      "Reads the full CSR, protocol, SAP, and tables as one corpus",
      "Checks consistency between efficacy claims, statistical tables, and conclusions",
      "Flags discrepancies in patient numbers, endpoints, dates, and AE summaries",
      "Traces every finding to section, table, and protocol version",
    ],
    outcome: "Internal detection reduces the risk of agency deficiency letters, which typically add months to the review cycle.",
  },
  {
    id: "submission",
    idx: "RULE PACK 05",
    title: "HelixProof",
    subtitle: "Cross-module contradiction detection for submissions",
    intro: "Checks a regulatory submission for internal contradictions across modules before it reaches the agency.",
    items: [
      "Reads across eCTD modules and supporting documents as one corpus",
      "Detects contradictions in figures, claims, dates, and cross-references",
      "Traces every finding to section and document version",
      "Re-runs against a revision and reports what changed",
    ],
    outcome: "Pre-filing detection reduces the likelihood of contradictions reaching the reviewing authority.",
  },
  {
    id: "capa",
    idx: "RULE PACK 06",
    title: "HelixTrace",
    subtitle: "Evidence assembly for quality investigations",
    intro: "Assembles the evidence base for a quality investigation — on top of your existing QMS, not in place of it.",
    items: [
      "Pulls batch records, prior deviations, related CAPAs, and relevant SOP sections",
      "Surfaces precedent: comparable events, conclusions, and actions taken",
      "Proposes root causes with evidence for and against each",
      "Drafts the rationale in your format, writes back under change control",
    ],
    outcome: "Evidence assembly time is reduced. The reasoning chain remains reconstructable at inspection.",
  },
  {
    id: "risk-register",
    idx: "RULE PACK 07",
    title: "HelixRisk",
    subtitle: "Continuous risk register scoring against ICH Q9",
    intro: "Keeps your quality risk register scored against ICH Q9, linking each risk to the controls that mitigate it.",
    items: [
      "Ingests your existing risk register, SOPs, deviations, and CAPA records",
      "Scores risks by severity, occurrence, and detectability against your own criteria",
      "Links each risk to control measures in place and flags gaps",
      "Triggers re-assessment when new deviations or CAPAs change the picture",
    ],
    outcome: "The risk register is updated when new events arrive, rather than periodically before an audit.",
  },
  {
    id: "literature",
    idx: "RULE PACK 08",
    title: "HelixWatch",
    subtitle: "Continuous literature screening for safety signals",
    intro: "Screens medical literature continuously for safety signals relevant to your marketed products.",
    items: [
      "Monitors PubMed, Embase, and configured sources on a defined schedule",
      "Assesses each publication against reference safety information and product profile",
      "Flags new signals, case reports, and class-effect findings with relevance scoring",
      "Drafts the literature review summary for PBRER/PSUR inclusion",
    ],
    outcome: "Literature monitoring becomes a continuous process with full traceability, not a periodic project.",
  },
];

export default function Product() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">NeuroHelix AI</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>Document review infrastructure for regulated life sciences</h1></ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              Deployed inside your cloud tenancy &mdash; private endpoints,
              audit trail, full traceability. Use cases run on top as rule packs.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Platform */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Platform</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Shared pipeline, configurable rule packs</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              One pipeline for every use case: read, map to a dated rulebook, cite the passage,
              record the trail, route to a reviewer. Only the rules change.
            </p>
          </ScrollReveal>
          <div className="grid-3" style={{ marginTop: "var(--s4)" }}>
            <ScrollReveal>
              <div className="card">
                <h3>Your cloud</h3>
                <p>Runs inside your cloud tenancy. No data leaves your network. Private endpoints, network isolation.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <div className="card">
                <h3>Agentic pipeline</h3>
                <p>Multi-agent orchestration: reading, rule-mapping, citation, and routing — each step logged, each decision traceable.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <div className="card">
                <h3>Audit trail</h3>
                <p>Every assessment records the document hash, rulebook version, findings, and reviewer decision. Immutable and re-runnable.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Rule packs */}
      <section style={{ background: "var(--dark-2)", padding: "var(--s4) 0 var(--s2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Rule packs</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Eight use cases on the same engine</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              Each rule pack is a configured use case &mdash; built with you,
              inside your environment, on your documents.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {products.map((p) => (
        <section className="uc" id={p.id} key={p.id}>
          <div className="wrap">
            <ScrollReveal>
              <div className="uc-head"><span className="idx">{p.idx}</span></div>
            </ScrollReveal>
            <ScrollReveal delay={0.06}><h2>{p.title}</h2></ScrollReveal>
            <ScrollReveal delay={0.08}><p className="uc-subtitle">{p.subtitle}</p></ScrollReveal>
            <ScrollReveal delay={0.1}><p className="intro">{p.intro}</p></ScrollReveal>

            <div className="uc-cols">
              <ScrollReveal delay={0.14}>
                <div>
                  <h4>What it does</h4>
                  <ul>
                    {p.items.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="uc-side">
                  <div className="box">
                    <h4>Outcome</h4>
                    <p className="out">{p.outcome}</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      <CTA
        title="Start with your own documents"
        description="Deployed inside your cloud tenancy. Baseline and success criteria agreed in writing before work begins."
      />
    </>
  );
}
