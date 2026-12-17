"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollReveal from "./ui/ScrollReveal";
import AnimatedCounter from "./ui/AnimatedCounter";

export default function GapSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="the-gap" className="band band-ink" ref={ref}>
      <div className="wrap">
        <ScrollReveal><div className="eyebrow" style={{ "--sec": "var(--blue-br)" } as React.CSSProperties}>Illustrative test</div></ScrollReveal>
        <ScrollReveal delay={0.06}><h2 className="sec">A 247-page document. Seven findings prepared for expert review.</h2></ScrollReveal>
        <ScrollReveal delay={0.1}><p className="lede" style={{ color: "var(--dark-text)" }}>In an internal illustrative test on a public 247-page document, two domain experts had previously identified two findings. HelixGuard identified seven, including five additional items for expert consideration &mdash; each with source evidence and a review record.</p></ScrollReveal>

        <div className="gap-hero">
          <div className="gap-side">
            <div className="gap-k">Human review</div>
            <div className="gap-n is-base"><AnimatedCounter target={2} /></div>
            <div className="gap-u">findings</div>
            <div className="gap-bar">
              <motion.i
                className="base"
                initial={{ width: 0 }}
                animate={inView ? { width: "28.6%" } : {}}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
              />
            </div>
          </div>

          <div className="gap-vs">
            <svg viewBox="0 0 40 24" aria-hidden="true"><path d="M2 12h34" /><path d="m28 4 8 8-8 8" /></svg>
            <span className="gap-delta">+5</span>
          </div>

          <div className="gap-side">
            <div className="gap-k">AI review</div>
            <div className="gap-n"><AnimatedCounter target={7} /></div>
            <div className="gap-u">findings</div>
            <div className="gap-bar">
              <motion.i
                className="lead"
                initial={{ width: 0 }}
                animate={inView ? { width: "100%" } : {}}
                transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
              />
            </div>
          </div>
        </div>

        <div className="gap-row">
          <ScrollReveal>
            <div className="gap-tile">
              <div className="gap-k">Document size</div>
              <div className="gap-m">247 <span className="u">pages</span></div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="gap-tile">
              <div className="gap-k">Time to prepare a signed decision record</div>
              <div className="gap-m">20 <span className="u">minutes</span></div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.14}>
            <div className="gap-tile">
              <ul className="flags">
                <li className="crit">
                  <svg className="fic" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 18.5 17H1.5z" /><path d="M10 8v3.6" /><circle cx="10" cy="14.2" r=".9" /></svg>
                  One critical dual-use risk detected
                </li>
                <li className="ok">
                  <svg className="fic" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" /><path d="m6.3 10.3 2.6 2.6 4.8-5.2" /></svg>
                  Evidence chain shown
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
