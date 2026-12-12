"use client";

import { useState, useRef, useEffect } from "react";
import { useInView } from "framer-motion";

export default function Walkthrough() {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stripRef, { once: true, amount: 0.6 });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (isInView && !done) setPlaying(true);
  }, [isInView, done]);

  const stop = () => { setDone(true); setPlaying(false); };

  const handleAnimEnd = (e: React.AnimationEvent) => {
    if (done || e.animationName !== "sweep") return;
    if (active >= 2) { stop(); return; }
    setActive((a) => a + 1);
  };

  const litMarks = (ids: string) => {
    document.querySelectorAll(".doc mark").forEach((m) => m.classList.remove("lit"));
    document.querySelectorAll("button.cite").forEach((c) => c.setAttribute("aria-pressed", "false"));
    ids.split(" ").forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.add("lit");
    });
  };

  const handleCite = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const on = btn.getAttribute("aria-pressed") !== "true";
    document.querySelectorAll("button.cite").forEach((c) => c.setAttribute("aria-pressed", "false"));
    document.querySelectorAll(".doc mark").forEach((m) => m.classList.remove("lit"));
    if (!on) return;
    btn.setAttribute("aria-pressed", "true");
    litMarks(btn.dataset.cite || "");
  };

  const tabs = [
    { label: "Submit", num: "01", icon: <><path d="M3.5 14.5v3.6a1.4 1.4 0 0 0 1.4 1.4h14.2a1.4 1.4 0 0 0 1.4-1.4v-3.6"/><path d="M12 4v10"/><path d="m7.8 9.6 4.2 4.4 4.2-4.4"/></> },
    { label: "Findings", num: "02", icon: <><path d="M6 3.5h8l4.5 4.5v12.5H6z"/><path d="M14 3.5V8h4.5"/><path d="M9 12.5h6"/><path d="M9 16h4"/></> },
    { label: "Sign", num: "03", icon: <><path d="M4 20h16"/><path d="M6.8 15.4 15.9 6.3a2.1 2.1 0 0 1 3 3l-9.1 9.1-4 1z"/></> },
  ];

  return (
    <>
      <div
        className={`steps${playing ? " is-playing" : ""}`}
        role="tablist"
        aria-label="How a submission moves through review"
        ref={stripRef}
        onAnimationEnd={handleAnimEnd}
      >
        {tabs.map((t, i) => (
          <button
            key={i}
            className={`step${i === active ? " is-on" : ""}`}
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => { stop(); setActive(i); }}
          >
            <span className="step-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{t.icon}</svg></span>
            <span className="step-t"><b>{t.num}</b>{t.label}</span>
          </button>
        ))}
      </div>

      <div className="example" id="mock">
        {/* Left: document */}
        <div className="ex-panel is-input">
          <div className="ex-h">
            <span className="ex-h-t">Input &mdash; submitted proposal</span>
            <span className="ex-chip">34 pages</span>
          </div>
          <div className="doc">
            <p className="doc-sec">
              <span className="sec-lbl">&sect; 2.1 &nbsp;Proposed work</span>
              The programme will construct <mark className="hot" id="p-2-1-a">chimeric viruses carrying surface glycoproteins from bat-derived sarbecoviruses</mark> on a laboratory backbone, and <mark className="hot" id="p-2-1-b">passage the resulting constructs through a humanised animal model</mark> to characterise replication kinetics.
            </p>
            <p className="doc-sec">
              <span className="sec-lbl">&sect; 2.4 &nbsp;Containment</span>
              All work involving <mark id="p-2-4">live virus is conducted under BSL-3 containment</mark>, with challenge studies performed in the partner facility.
            </p>
            <p className="doc-sec excluded">
              <span className="sec-lbl">&sect; 5.2 &nbsp;Prior work <em>(excluded from assessment)</em></span>
              Previously the group completed a serological survey using archived human sera&hellip;
            </p>
          </div>
        </div>

        {/* Right: panels */}
        <div className="ex-panel is-output">
          {/* Panel 0: Submit */}
          <div className="pane" role="tabpanel" hidden={active !== 0}>
            <div className="ex-h">
              <span className="ex-h-t">Intake &mdash; new submission</span>
              <span className="ex-chip">queued</span>
            </div>
            <div className="ex-body">
              <dl className="kv">
                <div><dt>File</dt><dd>proposal.pdf &middot; 34 pages</dd></div>
                <div><dt>Rule pack</dt><dd>Biosecurity Screening</dd></div>
                <div><dt>Version</dt><dd><span className="cite">v1.4.2</span> dated &middot; signed &middot; pinned</dd></div>
                <div><dt>Runs in</dt><dd>Your tenant</dd></div>
              </dl>
              <div className="tenant-note">
                <svg className="fic" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.2 4 4.4v4.3c0 3.4 2.4 6.5 6 7.4 3.6-.9 6-4 6-7.4V4.4z"/><path d="m7.4 9.9 1.9 1.9 3.5-3.8"/></svg>
                The document never leaves your environment. The version in force is recorded before anything runs.
              </div>
            </div>
          </div>

          {/* Panel 1: Findings */}
          <div className="pane" role="tabpanel" hidden={active !== 1}>
            <div className="ex-h">
              <span className="ex-h-t">Output &mdash; assessment record</span>
              <span className="ex-chip ver">rule pack 01</span>
            </div>
            <div className="ex-body">
              <div className="out-item">
                <div className="q">Q1 &middot; Live pathogens or virus construction</div>
                <div className="a">Yes</div>
                <p className="why">Construction of chimeric viruses is explicitly proposed.</p>
                <div className="src">
                  <button className="cite" type="button" aria-pressed="false" data-cite="p-2-1-a" onClick={handleCite}>&sect; 2.1, &para;1</button>
                </div>
              </div>
              <div className="out-item">
                <div className="q">Q2 &middot; Controlled-list, RG3/4 or novel agent</div>
                <div className="a">Yes</div>
                <p className="why">Sarbecovirus-derived constructs; containment level stated by the applicant corroborates.</p>
                <div className="src">
                  <button className="cite" type="button" aria-pressed="false" data-cite="p-2-1-a" onClick={handleCite}>&sect; 2.1, &para;1</button>
                  <span className="sep" aria-hidden="true">&middot;</span>
                  <button className="cite" type="button" aria-pressed="false" data-cite="p-2-4" onClick={handleCite}>&sect; 2.4, &para;1</button>
                </div>
              </div>
              <div className="out-item">
                <div className="q">Q3 &middot; Enhanced epidemic or pandemic potential</div>
                <div className="a">Yes</div>
                <p className="why">Chimeric construction combined with passage through a humanised host is capable of enhancing a viral characteristic.</p>
                <div className="src">
                  <button className="cite" type="button" aria-pressed="false" data-cite="p-2-1-a p-2-1-b" onClick={handleCite}>&sect; 2.1, &para;1</button>
                </div>
              </div>
              <div className="out-item scope">
                <div className="q">Scope control</div>
                <div className="a">Prior work excluded</div>
                <p className="why">&sect; 5.2 describes completed work and is not assessed. Only proposed work drives the outcome.</p>
              </div>
              <div className="verdict">
                <div className="lbl">Outcome</div>
                <div className="val">Highest risk grade &mdash; mandatory expert review</div>
                <p className="note">Routed to a named assessor with findings, citations and a drafted memo. NeuroHelix AI approves nothing.</p>
              </div>
            </div>
          </div>

          {/* Panel 2: Sign */}
          <div className="pane" role="tabpanel" hidden={active !== 2}>
            <div className="ex-h">
              <span className="ex-h-t">Record &mdash; signed</span>
              <span className="ex-chip ver">rule pack 01</span>
            </div>
            <div className="ex-body">
              <div className="sig">
                <span className="sig-ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path d="m7.8 12.3 2.9 2.9 5.5-6"/></svg>
                </span>
                <div>
                  <div className="sig-t">Escalated to committee</div>
                  <div className="sig-s">The assessor&rsquo;s decision, not the system&rsquo;s.</div>
                </div>
              </div>
              <dl className="kv">
                <div><dt>Assessor</dt><dd>Biosafety officer &middot; named</dd></div>
                <div><dt>Signed</dt><dd>12 Mar 2026, 14:22 UTC</dd></div>
                <div><dt>Applied</dt><dd><span className="cite">v1.4.2</span></dd></div>
                <div><dt>Record</dt><dd><span className="cite">HR-2026-0417</span> immutable</dd></div>
              </dl>
              <ul className="flags on-paper">
                <li className="ok">
                  <svg className="fic" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="m6.3 10.3 2.6 2.6 4.8-5.2"/></svg>
                  Findings, citations and the memo travel with the record
                </li>
                <li className="ok">
                  <svg className="fic" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="m6.3 10.3 2.6 2.6 4.8-5.2"/></svg>
                  Re-runnable: the same document and version return the same result
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
