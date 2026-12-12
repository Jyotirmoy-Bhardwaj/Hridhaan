import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "HridhaanAI Systems builds evidence-grade AI for regulated decisions, from a track record of shipping agentic AI into locked-down enterprise environments.",
};

export default function About() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">About</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>We build the evidence. Your expert keeps the judgement.</h1></ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede">
              Read the documents. Map them against a dated rulebook. Return findings that quote the passage
              behind each one. What we remove is the reading, and the days of assembling proof afterwards.
            </p>
          </ScrollReveal>
        </div>
      </header>

      {/* Track record */}
      <section id="track-record" className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Track record</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">This is not a first attempt at regulated AI</h2></ScrollReveal>
          <div className="stats">
            <ScrollReveal>
              <div>
                <div className="fig">3 in production</div>
                <div className="cap">Five agentic deployments built in nine months inside regulated pharmaceutical environments. Three run in production under GxP, validation and audit trail.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <div>
                <div className="fig">Benchmarked</div>
                <div className="cap">An open-source anomaly detection model we authored, independently benchmarked by third-party agencies in the UK and published on GitHub.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <div>
                <div className="fig">Rule pack 01</div>
                <div className="cap">Biosecurity Screening, built and running end to end.</div>
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <p className="lede" style={{ marginTop: "var(--s5)" }}>
              Shipping inside a customer&rsquo;s own environment is not new to us. It is how the last several systems
              were delivered &mdash; behind network isolation and private endpoints, through the client&rsquo;s own
              architecture review board.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* How we are set up */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">How we are set up</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Small on purpose</h2></ScrollReveal>
          <ScrollReveal delay={0.1}><p className="lede">Two founders, both working directly on every engagement.</p></ScrollReveal>
          <div className="grid-2">
            <ScrollReveal>
              <div className="card">
                <span className="num">Founder</span>
                <h3>Pooja Joshi</h3>
                <span className="founder-l">
                  <a href="https://www.linkedin.com/in/pooja-joshi-028011a3/" target="_blank" rel="noopener noreferrer">
                    LinkedIn<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3" /><path d="M4.4 3H9v4.6" /></svg>
                    <span className="vh">(opens in a new tab)</span>
                  </a>
                  <a href="https://scholar.google.com/citations?user=WjM1VssAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">
                    Google Scholar<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 9 3" /><path d="M4.4 3H9v4.6" /></svg>
                    <span className="vh">(opens in a new tab)</span>
                  </a>
                </span>
                <p>
                  An economist who moved into applied deep learning. Doctoral research at Inland Norway
                  University of Applied Sciences, published in IEEE Access, after earlier work on
                  macroeconomic modelling and financial markets. She owns the measurement half of the
                  product &mdash; the evaluation sets every rule pack is scored against, which is the part
                  most AI companies do not staff at all.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <div className="card">
                <span className="num">The team</span>
                <h3>Built inside other people&rsquo;s environments before</h3>
                <p>
                  AI engineers and architects, with experience from Fortune 500 enterprises and large-scale
                  life sciences delivery. Google Cloud Certified Professional ML Engineer. Seven years in
                  applied AI, four of them in industrial doctoral research. Agentic systems hand-coded to run
                  inside customers&rsquo; own cloud tenancies, delivered as architecture lead of a team of five
                  engineers.
                </p>
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.16}>
            <div className="status-note" style={{ marginTop: "var(--s5)" }}>
              <b>Published work.</b> IEEE Access (2026) &mdash; unsupervised multivariate anomaly detection.
              IEEE Sensors Journal (2021) &mdash; cyber-physical systems review.
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Manifesto */}
      <section id="manifesto" className="manifesto band band-violet">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Manifesto</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2>The reading problem is solved. The evidence problem is not.</h2></ScrollReveal>
          <div className="col">
            <ScrollReveal delay={0.12}>
              <p>
                Every few months a new model reads technical documents better than the last. That capability is
                not scarce, not defensible, and within a release or two it will be free. Building a company on
                reading slightly better than a general assistant is building on somebody else&rsquo;s roadmap.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <p>
                What does not arrive with the next model is the ability to <strong>prove how a decision was
                made</strong>. A regulated decision has a different shape from a good answer. Reproducible &mdash; the
                same document, the same rulebook, the same finding in three years. Traceable to the dated version
                of the rule in force that day. Quoted rather than paraphrased. And signed by someone who can be
                named when an inspector asks.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p>
                So the work that survives is unglamorous. Rule packs with dates attached. Evaluation sets labelled
                by an organisation&rsquo;s own experts. Validation documentation generated by the release. None of that
                is intelligence. All of it is labour &mdash; and labour is not what model releases erode.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.24}>
              <p className="close">
                Model releases commoditise intelligence. They do not commoditise evidence.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section id="how-we-work" className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">How we work</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h2 className="sec">Four weeks, and what happens in them</h2></ScrollReveal>
          <div className="grid-3">
            <ScrollReveal><div className="card"><span className="num">Week 0</span><h3>Scope and criteria</h3><p>What good looks like, which criteria are critical, and what counts as failure &mdash; agreed in writing before any work starts, not argued about at the end.</p></div></ScrollReveal>
            <ScrollReveal delay={0.08}><div className="card"><span className="num">Weeks 1&ndash;2</span><h3>Baseline and build</h3><p>We measure how long the review takes you today and how often your own reviewers agree with each other. Most organisations have never measured either. The rule pack is built against that.</p></div></ScrollReveal>
            <ScrollReveal delay={0.16}><div className="card"><span className="num">Weeks 3&ndash;4</span><h3>Run and decide</h3><p>It runs on your real documents and is scored against your experts&rsquo; labelled decisions. You end the four weeks with measured numbers, a working prototype and a decision you can defend &mdash; not an open-ended programme.</p></div></ScrollReveal>
          </div>
          <ScrollReveal delay={0.22}>
            <div className="status-note" style={{ marginTop: "var(--s5)" }}>
              <b>Where the company stands today.</b> Rule pack 01 is built; 02 to 05 are in development on the
              same engine. We are taking on a small number of first engagements, and would rather say so plainly
              than have you discover it in month three.
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTA title="Tell us which documents are costing you the most time" description="If a review in your organisation takes an expert hours per document and has to be defensible afterwards, that is the conversation worth having." />
    </>
  );
}
