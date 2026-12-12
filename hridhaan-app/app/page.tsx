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
          <div className="hero-symbol">
            <DotGrid />
          </div>
          <div className="hero-text">
            <ScrollReveal delay={0.1}>
              <h1>Neuro<span className="h1-accent">Vigil</span></h1>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <p className="sub hero-desc">Agentic review for regulated decisions.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="typewriter-line"><TypeWriter /></div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="problem plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">The problem</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">
              The review takes days.<br />
              <span className="sec-accent">The proof takes longer.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              <strong>Most of the time is reading and assembling proof, not making the decision.</strong>{" "}
              When the expert leaves, the institutional knowledge goes with them.
              When the regulation updates, every past assessment needs re-checking.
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
          <ScrollReveal><div className="eyebrow">What NeuroVigil produces</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">An agentic assessment, end to end</h2></ScrollReveal>
          <Walkthrough />
          <p className="mock-note">Illustrative example using publicly described policy criteria. No customer document is reproduced.</p>
        </div>
      </section>

      {/* Rule packs */}
      <section id="rule-packs" className="band band-violet">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Rule packs</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Five regulated reviews, one engine</h2></ScrollReveal>
          <ScrollReveal delay={0.1}><p className="lede" style={{ color: "#e7dffa" }}>Each produces the record its reviewer writes by hand today.</p></ScrollReveal>
          <div className="packs">
            {[
              { href: "/use-cases#dual-use", icon: <><path d="M12 3 4.5 6v5.5c0 4.4 3.1 8.3 7.5 9.5 4.4-1.2 7.5-5.1 7.5-9.5V6z"/><circle cx="12" cy="11.5" r="2.4"/></>, num: "01", title: "Biosecurity Screening", desc: "Screens research proposals for biosecurity and dual-use risk, before funding is committed." },
              { href: "/use-cases#export-control", icon: <><path d="M3 8.5 10 5l7 3.5-7 3.5z"/><path d="M3 8.5v7L10 19l7-3.5v-7"/><path d="M10 12v7"/><path d="M20.5 3v18" strokeDasharray="2.5 2.5"/></>, num: "02", title: "Export Control", desc: "Screens technical content and intangible transfer against control lists." },
              { href: "/use-cases#pharmacovigilance", icon: <path d="M3 12h3.5l2-5.5 3.5 11 2.5-6.5H21"/>, num: "03", title: "Pharmacovigilance Triage", desc: "Triages adverse event cases and drafts the narrative, inside a validated environment." },
              { href: "/use-cases#capa", icon: <><path d="M9 4h6v3H9z"/><path d="M15 5.5h3v15H6v-15h3"/><path d="M9 13.5l2 2 4-4"/></>, num: "04", title: "Quality Investigations", desc: "Assembles the evidence base for a quality investigation, on top of your existing system." },
              { href: "/use-cases#submission", icon: <><path d="M6.5 3h7l4 4v10h-11z"/><path d="M13.5 3v4h4"/><path d="M3.5 7v14h11"/></>, num: "05", title: "Submission Consistency", desc: "Checks a submission for internal contradiction before it goes to the agency." },
            ].map((pack, i) => (
              <ScrollReveal key={pack.href} delay={i * 0.06}>
                <Link className="pack" href={pack.href}>
                  <div className="idx">
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">{pack.icon}</svg>
                    <span>{pack.num}</span>
                  </div>
                  <div>
                    <h3>{pack.title}</h3>
                    <p className="pack-d">{pack.desc}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture — supporting detail, not the headline */}
      <section id="architecture" className="plain" style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow" style={{ "--sec": "var(--blue-br)" } as React.CSSProperties}>Architecture</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Your documents never leave your tenant</h2></ScrollReveal>
          <ScrollReveal delay={0.1}><p className="lede">Pinned and versioned, so the same document returns the same assessment years later.</p></ScrollReveal>
          <ScrollReveal delay={0.16}><ArchitectureDiagram /></ScrollReveal>
        </div>
      </section>

      {/* Assurance */}
      <section id="assurance" className="plain sec-green">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Assurance</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Measured before it ships. Deployed where the data already is.</h2></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede">
              We are not biosecurity scientists, pharmacovigilance assessors or export-control officers.
              That is why every rule pack is built with the people who are, and scored against their own labelled decisions.
            </p>
          </ScrollReveal>
          <div className="split">
            <ScrollReveal>
              <div>
                <div className="kicker">Evaluation</div>
                <h3><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4.2-4.6"/><circle cx="12" cy="17" r="1.2"/></svg> The release gate</h3>
                <p>Every rule pack is scored against an expert-labelled set built from your own past decisions. No version ships until it clears:</p>
                <ul>
                  <li>Agreement with expert consensus, at a threshold agreed in writing</li>
                  <li>Full recall on critical criteria across the labelled set</li>
                  <li>Determinism verified across re-runs</li>
                  <li>Fails closed &mdash; uncertainty escalates, it never clears</li>
                  <li>Validation documentation generated by the release</li>
                </ul>
                <p className="note-sm">Recall is set first, and agreed in writing. The time saving is whatever remains once it is met.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div>
                <div className="kicker">Deployment</div>
                <h3><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="11" height="6" rx="1.5"/><rect x="3.5" y="13.5" width="11" height="6" rx="1.5"/><path d="M6.5 7.5h.01M6.5 16.5h.01"/><path d="M18 8.5l3 1.2v3.1c0 2.3-1.3 4.3-3 5-1.7-.7-3-2.7-3-5v-3.1z"/></svg> Inside your tenant</h3>
                <p>Rule packs arrive as signed, versioned bundles &mdash; the pattern any licensed enterprise software uses.</p>
                <ul>
                  <li>Your documents never leave your environment</li>
                  <li>Versions change when you accept them, and each assessment records which ran</li>
                  <li>Signed offline packages where nothing outbound is permitted</li>
                  <li>Works best where Azure or M365 is already in place</li>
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
          <ScrollReveal><div className="mark">Why this holds</div></ScrollReveal>
          <ScrollReveal delay={0.08}><p className="big">Model releases commoditise intelligence, not evidence.</p></ScrollReveal>
          <ScrollReveal delay={0.14}><p className="sub">None of them can tell you which rulebook version applied, or be signed for by a named person.</p></ScrollReveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
