"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";

const steps: { num: string; title: string; line: string; detail: string; icon: React.ReactNode }[] = [
  {
    num: "01",
    title: "Deploy",
    line: "Your cloud. Your rules.",
    detail: "Azure tenancy — private endpoints, zero data egress. Other clouds on request.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="22" width="32" height="18" rx="3" />
        <path d="M16 22V14a8 8 0 0 1 16 0v8" />
        <circle cx="24" cy="32" r="3" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Connect",
    line: "Plugs into your systems.",
    detail: "Safety databases, QMS, eCTD archives, literature feeds.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="24" r="5" />
        <circle cx="36" cy="12" r="5" />
        <circle cx="36" cy="36" r="5" />
        <path d="M17 22l14-8M17 26l14 8" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Read",
    line: "Every page. Every table.",
    detail: "Full documents, not summaries. Thousands of pages in minutes.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8h14a4 4 0 0 1 4 4v28a3 3 0 0 0-3-3H6z" />
        <path d="M42 8H28a4 4 0 0 0-4 4v28a3 3 0 0 1 3-3h15z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Assess",
    line: "Mapped to dated rules.",
    detail: "Every finding cites the rule version and the passage that triggered it.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 24l8 8 16-16" />
        <circle cx="24" cy="24" r="20" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Report",
    line: "Audit trail included.",
    detail: "Findings routed to named reviewers. E-signature, change control, validation documentation.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 6h20v36H14z" />
        <path d="M20 16h8M20 22h8M20 28h5" />
        <path d="M34 30l-6 6-3-3" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">How it works</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>Five steps. One pipeline.</h1></ScrollReveal>
        </div>
      </header>

      <section className="plain">
        <div className="wrap">
          {/* Interactive flow */}
          <div className="flow-track">
            {steps.map((s, i) => (
              <ScrollReveal key={s.num} delay={i * 0.08}>
                <button
                  className={`flow-card${active === i ? " active" : ""}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                >
                  <div className="flow-icon">{s.icon}</div>
                  <span className="flow-num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p className="flow-line">{s.line}</p>
                </button>
              </ScrollReveal>
            ))}
          </div>

          {/* Connector arrows */}
          <div className="flow-arrows">
            {[0, 1, 2, 3].map((i) => (
              <svg key={i} className="flow-arrow" viewBox="0 0 24 12" fill="none">
                <path d="M0 6h20M16 1l5 5-5 5" stroke="var(--rule-2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ))}
          </div>

          {/* Detail panel */}
          <div className="flow-detail" key={active}>
            <span className="flow-detail-num">{steps[active].num}</span>
            <h2>{steps[active].title}</h2>
            <p>{steps[active].detail}</p>
          </div>
        </div>
      </section>

      {/* Deployment timeline */}
      <section style={{ background: "var(--dark-2)" }}>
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

      {/* What you get */}
      <section className="plain">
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
                <span className="flow-out-num">GxP-ready</span>
                <p>21 CFR Part 11 / Annex 11</p>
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
