"use client";

import { useRef } from "react";
import ScrollReveal from "./ui/ScrollReveal";
import AnimatedCounter from "./ui/AnimatedCounter";

const specs = [
  {
    value: 100,
    suffix: "%",
    label: "Cited findings",
    desc: "Every finding is linked to its supporting evidence. Findings without evidence are not published.",
    color: "var(--blue)",
  },
  {
    value: 10,
    suffix: "/10",
    label: "Re-run consistency",
    desc: "In the stated test configuration, results were consistent across 10 consecutive runs using the same document and rule-pack version.",
    color: "var(--violet)",
  },
  {
    value: 0,
    suffix: "",
    label: "Silent clears",
    desc: "Cases the system cannot assess confidently are routed for human review rather than silently treated as cleared.",
    color: "var(--green-dk)",
  },
];

export default function SpecCards() {
  return (
    <section className="specs plain" style={{ background: "var(--dark-2)" }}>
      <div className="wrap">
        <ScrollReveal>
          <div className="eyebrow">Specifications</div>
        </ScrollReveal>
        <ScrollReveal delay={0.06}>
          <h2 className="sec">How the system behaves</h2>
        </ScrollReveal>
        <div className="spec-grid">
          {specs.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.08}>
              <div className="spec-card">
                <div className="spec-num" style={{ color: s.color }}>
                  <AnimatedCounter target={s.value} suffix={s.suffix} />
                </div>
                <div className="spec-body">
                  <div className="spec-label">{s.label}</div>
                  <p className="spec-desc">{s.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
