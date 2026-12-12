import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Use cases",
  description:
    "Five rule packs on one engine: dual-use and biosecurity screening, export control and technology transfer, pharmacovigilance case triage, deviation and CAPA investigation, regulatory submission consistency.",
};

const useCases = [
  {
    id: "dual-use",
    idx: "RULE PACK 01",
    title: "Biosecurity Screening",
    intro: "Screens research proposals for content that could create biosecurity or dual-use risk, before funding is committed.",
    items: [
      "Reads proposals, protocols and annexes in full — not titles and abstracts, where the risk rarely sits",
      "Assesses against US DURC and pandemic-potential criteria, EU dual-use regulation and Australia Group lists",
      "Flags the criterion touched and links to the passage that triggered it",
      "Routes low-confidence items to human review, and drafts the reviewer's memo",
    ],
    outcome: "Coverage moves from a shortlist to the full portfolio, every decision carrying its own evidence.",
  },
  {
    id: "export-control",
    idx: "RULE PACK 02",
    title: "Export Control",
    intro: "Screens technical content and intangible transfer against export control lists, recording which dated list version applied.",
    items: [
      "Reads collaboration agreements, manuscripts, technical exchanges and transfer packages",
      "Assesses against EU 2021/821 Annex I and the underlying regime lists",
      "Records the list version in force at screening, so the decision can be defended later",
      "Flags intangible transfer — the least-tooled, highest-volume part of the regulation",
    ],
    outcome: "Compliance can screen technical content, not only catalogued goods — and prove what against.",
  },
  {
    id: "pharmacovigilance",
    idx: "RULE PACK 03",
    title: "Pharmacovigilance Triage",
    intro: "Triages adverse event cases and drafts the narrative, inside a validated environment that writes back under change control.",
    items: [
      "Ingests case intake from the safety database and source documents",
      "Assesses seriousness and expectedness against the reference safety information",
      "Suggests coding and detects duplicates, with the evidence for each",
      "Drafts the narrative for review, and writes back with e-signature and audit trail",
    ],
    outcome: "Handling time per case falls against a number the organisation already measures and reports.",
  },
  {
    id: "capa",
    idx: "RULE PACK 04",
    title: "Quality Investigations",
    intro: "Assembles the evidence base for a quality investigation, on top of the existing quality system rather than in place of it.",
    items: [
      "Pulls batch records, prior deviations, related CAPAs and relevant SOP sections",
      "Surfaces precedent — comparable events, what was concluded, what was implemented",
      "Proposes root causes with the evidence for and against each",
      "Drafts the rationale in your own format, and writes back under change control",
    ],
    outcome: "Investigations close faster, and the reasoning remains reconstructable at inspection years later.",
  },
  {
    id: "submission",
    idx: "RULE PACK 05",
    title: "Submission Consistency",
    intro: "Checks a submission for internal contradiction across modules before it goes to the agency.",
    items: [
      "Reads across submission modules and supporting documents as one corpus",
      "Detects contradictions in figures, claims, dates and cross-references",
      "Traces every finding to section and document version",
      "Re-runs against a revision and reports what changed",
    ],
    outcome: "Avoidable deficiency letters are caught internally, where they cost days rather than months.",
  },
];

export default function UseCases() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Use cases</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>Five rule packs on one engine</h1></ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              The pipeline is the same every time: read, map to a dated framework version, cite the passage,
              record the trail, route to a named reviewer. Only the rulebook changes.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.16}>
            <div className="status-note">
              <b>Where this stands today.</b> Rule pack 01 is available and runs end to end. Pack 02 is in
              development; packs 03 to 05 are planned &mdash; described here as designed, not delivered.
            </div>
          </ScrollReveal>
        </div>
      </header>

      {useCases.map((uc) => (
        <section className="uc" id={uc.id} key={uc.id}>
          <div className="wrap">
            <ScrollReveal>
              <div className="uc-head"><span className="idx">{uc.idx}</span></div>
            </ScrollReveal>
            <ScrollReveal delay={0.06}><h2>{uc.title}</h2></ScrollReveal>
            <ScrollReveal delay={0.1}><p className="intro">{uc.intro}</p></ScrollReveal>
            <div className="uc-cols">
              <ScrollReveal delay={0.14}>
                <div>
                  <h4>What it does</h4>
                  <ul>
                    {uc.items.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="uc-side">
                  <div className="box">
                    <h4>Outcome</h4>
                    <p className="out">{uc.outcome}</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      <CTA
        title="A fixed-scope assessment engagement, on your own documents"
        description="Four weeks on your documents, inside your environment. Measured baseline numbers and a working prototype. Success criteria agreed in writing before it starts."
      />
    </>
  );
}
