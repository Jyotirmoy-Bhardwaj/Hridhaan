import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Trust & Governance",
  description:
    "Enterprise security, validation, auditability and human oversight in the NeuroHelix AI platform.",
};

const areas = [
  {
    title: "Deployment",
    items: [
      "Single-tenant deployment options within the customer’s cloud environment",
      "Private endpoints and network isolation configured to the agreed architecture",
      "Data-flow boundaries documented before deployment",
    ],
  },
  {
    title: "Data protection",
    items: [
      "Encryption at rest and in transit where supported by the deployment",
      "Customer-defined retention and deletion arrangements",
      "Documented data-handling procedures",
    ],
  },
  {
    title: "Identity and access",
    items: [
      "Role-based access and least-privilege configuration",
      "Integration with supported enterprise identity providers",
      "Reviewer actions associated with authenticated user identities",
    ],
  },
  {
    title: "Governance",
    items: [
      "Version-controlled prompts, models and rule packs",
      "Configuration changes logged with timestamps and authors",
      "Controlled release and update processes",
    ],
  },
  {
    title: "Traceability",
    items: [
      "Document hashes captured at ingestion",
      "Findings linked to source evidence",
      "Assessment version, rulebook version and reviewer action stored together",
    ],
  },
  {
    title: "Human oversight",
    items: [
      "AI prepares assessments; authorised reviewers retain decision authority",
      "Uncertainty and mandatory review triggers route to designated people",
      "Clear separation between AI recommendation and human decision",
    ],
  },
  {
    title: "Validation",
    items: [
      "Intended use, test methodology and acceptance thresholds agreed in writing",
      "Changes managed through a defined process",
      "Validation evidence produced within the agreed scope",
    ],
  },
  {
    title: "Operations",
    items: [
      "Platform monitoring and alerting",
      "Incident-response procedures",
      "Backup and disaster-recovery arrangements defined for the deployment",
    ],
  },
];

const assets = [
  "Security architecture overview and data-flow diagram",
  "Sample audit record and evidence package",
  "Model and rule-pack evaluation methodology",
  "Deployment prerequisites and responsibility matrix",
  "Data processing agreement and subprocessor disclosure",
];

export default function Trust() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Trust &amp; Governance</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h1>Security, validation and human oversight by design</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede" style={{ maxWidth: "56ch" }}>
              NeuroHelix AI is designed for deployment in regulated environments
              where data boundaries, controlled changes, traceability and
              accountable review matter. The exact controls available depend on
              the agreed architecture, customer environment and intended use.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18}>
            <div className="page-photo">
              <img src="/assets/trust-infra.jpg" alt="Server racks in a dimly lit equipment room" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </header>

      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow sec-blue">Governance areas</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">Eight areas of enterprise control</h2>
          </ScrollReveal>

          <div className="grid-2" style={{ marginTop: "var(--s4)" }}>
            {areas.map((a, i) => (
              <ScrollReveal key={a.title} delay={i * 0.04}>
                <div className="gov-card">
                  <h3>{a.title}</h3>
                  <ul>
                    {a.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Important</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">Regulatory compliance is a shared responsibility</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="disclaimer-box">
              <p>
                Regulatory compliance is a shared responsibility. Requirements
                such as 21&nbsp;CFR Part&nbsp;11, EU GMP Annex&nbsp;11 and GxP
                validation depend on intended use, system configuration, validation
                evidence, operating procedures and customer responsibilities. They
                are not automatic properties of an AI platform. Compliance depends
                on the combined platform, deployment, procedures and documented
                validation evidence.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow sec-green">Documentation</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">Trust assets available on request</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <ul className="trust-assets">
              {assets.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.14}>
            <p style={{ marginTop: "var(--s3)", color: "var(--dark-text)" }}>
              Contact <a href="mailto:pooja@hridhaan.ai">pooja@hridhaan.ai</a> to
              discuss deployment architecture, governance controls and validation
              requirements, or to request any of these documents.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CTA
        title="Review the architecture before you commit."
        description="Contact pooja@hridhaan.ai to discuss deployment architecture, governance controls and validation requirements."
      />
    </>
  );
}
