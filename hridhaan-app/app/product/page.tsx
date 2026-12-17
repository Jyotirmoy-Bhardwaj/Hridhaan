import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Product",
  description:
    "HelixGuard: eight rule packs on one platform — biosecurity screening, export control, pharmacovigilance, clinical study reports, regulatory submissions, quality investigations, risk registers, and literature monitoring.",
};

type RulePack = {
  id: string;
  idx: string;
  title: string;
  subtitle: string;
  intro: string;
  items: string[];
  outcome: string;
  maturity: "pilot" | "dev";
};

const products: RulePack[] = [
  {
    id: "dual-use",
    idx: "RULE PACK 01",
    title: "Dual-use screening",
    subtitle: "Dual-use risk screening for research proposals",
    intro: "Screen research proposals, protocols and supporting documents for biosecurity and dual-use considerations before funding and throughout the project lifecycle.",
    items: [
      "Reads proposals, protocols and annexes in full, rather than relying only on titles and abstracts",
      "Maps relevant content against configured criteria, including US DURC and pandemic-potential criteria, EU dual-use requirements and applicable Australia Group lists",
      "Routes any document naming a configured listed agent for human review, regardless of the model’s overall assessment",
      "Links each identified criterion to the evidence that triggered it",
      "Reassesses a project when new reports arrive and records what changed and why",
      "Routes low-confidence items to a reviewer with a draft assessment memo",
    ],
    outcome: "Extend structured screening beyond a shortlist to a broader project portfolio, while retaining evidence for each assessment and tracking changes over time.",
    maturity: "pilot",
  },
  {
    id: "export-control",
    idx: "RULE PACK 02",
    title: "Export-control screening",
    subtitle: "Export control screening for technical content",
    intro: "Screen technical documents and intangible transfers against configured export-control frameworks, while recording the list and version used at the time of assessment.",
    items: [
      "Reviews collaboration agreements, manuscripts, technical exchanges and transfer packages",
      "Maps content against EU Regulation 2021/821 Annex I and configured underlying regime lists",
      "Records the applicable list version for each assessment",
      "Identifies content that may warrant review as an intangible technology transfer",
    ],
    outcome: "Support review of technical content as well as catalogued goods, with a traceable record of the list version applied.",
    maturity: "dev",
  },
  {
    id: "pharmacovigilance",
    idx: "RULE PACK 03",
    title: "Adverse-event triage",
    subtitle: "Adverse-event triage and narrative drafting",
    intro: "Support adverse event case review by bringing intake information and source documents together in a controlled workflow.",
    items: [
      "Ingests case intake from the safety database and associated source documents",
      "Supports assessment of seriousness and expectedness against the configured reference safety information",
      "Suggests MedDRA coding and surfaces potential duplicates with supporting evidence",
      "Prepares a draft case narrative for authorised review and controlled write-back where the integration and validation scope support it",
    ],
    outcome: "Aim to reduce case-handling effort while retaining reviewer oversight, source evidence and the required change-control record.",
    maturity: "dev",
  },
  {
    id: "csr",
    idx: "RULE PACK 04",
    title: "CSR consistency checks",
    subtitle: "Clinical study report consistency checking",
    intro: "Review clinical study reports against the protocol, statistical analysis plan and relevant study materials to surface inconsistencies for expert review.",
    items: [
      "Reads the CSR, protocol, SAP and tables as a connected document set",
      "Checks consistency between efficacy claims, statistical tables and conclusions",
      "Surfaces discrepancies in patient numbers, endpoints, dates and adverse-event summaries",
      "Traces findings to the relevant section, table and protocol version",
    ],
    outcome: "Identify potential inconsistencies earlier in the internal review process, before submission.",
    maturity: "dev",
  },
  {
    id: "submission",
    idx: "RULE PACK 05",
    title: "Submission checks",
    subtitle: "Cross-module contradiction detection for submissions",
    intro: "Check regulatory submissions for internal inconsistencies across eCTD modules and supporting documents.",
    items: [
      "Reads across eCTD modules and supporting documents as a connected corpus",
      "Surfaces contradictions in figures, claims, dates and cross-references",
      "Links each finding to the relevant section and document version",
      "Re-runs checks against a revised submission and reports what changed",
    ],
    outcome: "Give submission teams an evidence-linked opportunity to resolve internal inconsistencies before filing.",
    maturity: "dev",
  },
  {
    id: "capa",
    idx: "RULE PACK 06",
    title: "Quality-investigation review",
    subtitle: "Evidence assembly for quality investigations",
    intro: "Assemble relevant evidence for quality investigations alongside, not instead of, the organisation’s existing QMS.",
    items: [
      "Retrieves relevant batch records, prior deviations, related CAPAs and SOP sections",
      "Surfaces comparable events, prior conclusions and actions as potential precedent",
      "Proposes possible root causes with supporting and conflicting evidence",
      "Prepares investigation rationale in the organisation’s format for review and controlled write-back where configured",
    ],
    outcome: "Reduce the effort involved in evidence assembly while keeping the reasoning and source trail reconstructable.",
    maturity: "dev",
  },
  {
    id: "risk-register",
    idx: "RULE PACK 07",
    title: "Risk-register support",
    subtitle: "Continuous risk register support against ICH Q9",
    intro: "Support ongoing review of the quality risk register by linking risks, scoring criteria and relevant controls.",
    items: [
      "Ingests the existing risk register, SOPs, deviations and CAPA records",
      "Applies the organisation’s defined severity, occurrence and detectability criteria",
      "Links risks to control measures and surfaces potential gaps",
      "Triggers reassessment workflows when new deviations or CAPAs may change the risk picture",
    ],
    outcome: "Help teams keep risk assessments current as relevant quality events occur, rather than relying only on periodic review.",
    maturity: "dev",
  },
  {
    id: "literature",
    idx: "RULE PACK 08",
    title: "Literature screening",
    subtitle: "Continuous literature screening for product safety signals",
    intro: "Screen configured medical literature sources for publications relevant to the safety profile of marketed products.",
    items: [
      "Monitors configured sources such as PubMed and, where licensed access and integration are arranged, Embase",
      "Assesses publications against the configured reference safety information and product profile",
      "Surfaces potential signals, case reports and class-effect findings with relevance indicators and linked evidence",
      "Prepares draft literature-review summaries for qualified safety professionals to assess for PBRER/PSUR workflows",
    ],
    outcome: "Support a continuous, traceable literature-screening workflow rather than a periodic manual search exercise.",
    maturity: "dev",
  },
];

const domains = [
  {
    title: "Biosecurity & trade compliance",
    desc: "Research risk, dual-use screening and export controls.",
    ids: ["dual-use", "export-control"],
    img: "/assets/domain-biosecurity.jpg",
  },
  {
    title: "Clinical & regulatory intelligence",
    desc: "Adverse-event triage, clinical report consistency and submission checks.",
    ids: ["pharmacovigilance", "csr", "submission"],
    img: "/assets/domain-clinical.jpg",
  },
  {
    title: "Quality & risk intelligence",
    desc: "Quality investigation evidence and continuous risk register support.",
    ids: ["capa", "risk-register"],
    img: "/assets/domain-quality.jpg",
  },
  {
    title: "Safety intelligence",
    desc: "Literature screening and safety signal support.",
    ids: ["literature"],
    img: "/assets/domain-safety.jpg",
  },
];

export default function Product() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">HelixGuard</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>One governed platform.<br />Four domains. Eight use cases.</h1></ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              HelixGuard brings eight regulated workflows together on one
              platform. From biosecurity screening to clinical reviews and
              quality investigations, it helps teams identify relevant findings,
              check supporting evidence and prepare assessments for authorised
              reviewers. Each use case follows defined, version-controlled
              criteria.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Platform */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Platform</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">One pipeline. Domain-specific rules. A traceable record.</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              One pipeline powers every use case: ingest, apply dated domain
              criteria, verify evidence, record the trail and route uncertainty
              to a reviewer.
              The workflow stays consistent; the criteria change by use case.
            </p>
          </ScrollReveal>
          <div className="grid-3" style={{ marginTop: "var(--s4)" }}>
            <ScrollReveal>
              <div className="card">
                <h3>Private deployment</h3>
                <p>Designed to run within the customer&rsquo;s cloud environment, using agreed network boundaries and deployment controls.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <div className="card">
                <h3>Versioned regulatory intelligence</h3>
                <p>Each assessment records the applicable framework versions, source evidence and criteria used &mdash; fully reconstructable at any point.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <div className="card">
                <h3>Human-governed decisions</h3>
                <p>The system prepares findings and recommendations. Authorised professionals retain decision authority, and reviewer actions are recorded.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="plain" style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Integrations</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Works where your documents, records and data live</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              PDFs, Office files, system records and data feeds flow in from
              the systems you already run &mdash; through standard Azure
              integration (Power Automate and Azure Data Factory connectors),
              not custom middleware. From a single file to millions of items
              under continuous assessment, the same governed pipeline applies.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.14}>
            <div className="integration-row">
              <span className="integration-chip">SharePoint</span>
              <span className="integration-chip">Salesforce</span>
              <span className="integration-chip">SAP</span>
              <span className="integration-chip">Safety databases</span>
              <span className="integration-chip">QMS</span>
              <span className="integration-chip">PubMed &amp; literature sources</span>
              <span className="integration-chip">Azure Blob &amp; file shares</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.18}>
            <p className="note-sm" style={{ marginTop: "var(--s3)" }}>
              Connectors are scoped and configured per deployment, inside your tenant.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Rule packs intro + domain overview */}
      <section style={{ background: "var(--dark-2)", padding: "var(--s4) 0 var(--s2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Rule packs</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Eight use cases across four domains</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              Each rule pack is a configured use case &mdash; built with you,
              inside your environment, on your data.
            </p>
          </ScrollReveal>

          <div className="grid-2" style={{ marginTop: "var(--s4)" }}>
            {domains.map((d, i) => (
              <ScrollReveal key={d.title} delay={i * 0.06}>
                <div className="domain-card">
                  <div className="domain-card-img">
                    <Image src={d.img} alt={d.title} width={800} height={450} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div className="domain-card-body">
                    <h3>{d.title}</h3>
                    <p>{d.desc}</p>
                    <p className="domain-card-packs">
                      {d.ids.map((id) => products.find((p) => p.id === id)?.title).join(" · ")}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pilot-ready rule packs — full detail */}
      {products.filter((p) => p.maturity === "pilot").map((p) => (
        <section className="uc" id={p.id} key={p.id}>
          <div className="wrap">
            <ScrollReveal>
              <div className="uc-head"><span className="idx">{p.idx}</span></div>
            </ScrollReveal>
            <ScrollReveal delay={0.06}>
              <h2>
                {p.title}
                <span className="maturity-badge pilot">Production-grade</span>
              </h2>
            </ScrollReveal>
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

      {/* Additional rule packs — compact grid */}
      <section className="plain" style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">More use cases</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Seven more use cases on the same platform &mdash; built with pilot partners</h2></ScrollReveal>
          <div className="grid-2" style={{ marginTop: "var(--s4)" }}>
            {products.filter((p) => p.maturity === "dev").map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.04}>
                <div className="card" id={p.id}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "var(--s2)", marginBottom: "var(--s1)" }}>
                    <span className="idx" style={{ fontSize: "0.75rem" }}>{p.idx}</span>
                    <h3 style={{ margin: 0 }}>{p.title}</h3>
                  </div>
                  <p className="uc-subtitle" style={{ marginBottom: "var(--s1)" }}>{p.subtitle}</p>
                  <p style={{ fontSize: "0.9rem", color: "var(--dark-text)" }}>{p.outcome}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Pick a use case. See the value in weeks, not months."
        description="We review your workflow, agree success criteria in writing and deploy a pilot inside your environment."
      />
    </>
  );
}
