"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import ScrollReveal from "./ui/ScrollReveal";
import AnimatedCounter from "./ui/AnimatedCounter";

const specs = [
  {
    value: 100,
    suffix: "%",
    label: "Cited",
    desc: "Every finding traces back to the source passage. No citation, no finding.",
    color: "var(--blue)",
  },
  {
    value: 10,
    suffix: "x",
    label: "Reproducible",
    desc: "Same document and rulebook version produce the same result — verified across 10 consecutive runs.",
    color: "var(--violet)",
  },
  {
    value: 0,
    suffix: "",
    label: "Silent passes",
    desc: "Uncertainty escalates to a named reviewer. The system never clears what it cannot assess.",
    color: "var(--green-dk)",
  },
];

export default function SpecCards() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="specs plain" ref={ref} style={{ background: "var(--dark-2)" }}>
      <div className="wrap">
        <ScrollReveal>
          <div className="eyebrow">Specifications</div>
        </ScrollReveal>
        <ScrollReveal delay={0.06}>
          <h2 className="sec">What NeuroHelix AI guarantees</h2>
        </ScrollReveal>
        <div className="spec-grid">
          {specs.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.08}>
              <div className="spec-card">
                <div className="spec-val" style={{ color: s.color }}>
                  {inView ? <AnimatedCounter target={s.value} /> : 0}
                  {s.suffix}
                </div>
                <div className="spec-label">{s.label}</div>
                <p className="spec-desc">{s.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
