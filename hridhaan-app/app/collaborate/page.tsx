import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Collaborate",
  description:
    "Collaborate with Hridhaan.ai — we build agentic AI systems for regulated life sciences and deliver them with partners: agent orchestration, rule-pack authoring, domain benchmarks and evaluation.",
};

export default function Collaborate() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Work with us</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h1>Work with us to solve real challenges in regulated life sciences</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede" style={{ maxWidth: "56ch" }}>
              Hridhaan.ai builds agentic AI systems for regulated life sciences
              &mdash; governed multi-agent pipelines that produce evidence-linked
              outputs under human sign-off &mdash; and we deliver them with
              partners. Collaborators work with us on agent orchestration,
              rule-pack authoring, domain benchmarks and evaluation. We look for
              people and organisations who bring deep domain knowledge, a real
              compliance workflow or engineering strength in one of these areas.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18}>
            <p style={{ marginTop: "var(--s3)" }}>
              Reach us at{" "}
              <a href="mailto:pooja@hridhaan.ai">pooja@hridhaan.ai</a> to
              start a conversation about your workflow.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.24}>
            <div className="page-photo">
              <img src="/assets/collaborate-review.jpg" alt="Two colleagues working through documents together at a desk" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </header>

      {/* What we bring */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow sec-blue">What we bring</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">What we contribute to a collaboration</h2>
          </ScrollReveal>

          <div className="collab-grid">
            <ScrollReveal delay={0.1}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="6" width="36" height="36" rx="4" /><path d="M6 18h36" /><path d="M18 18v24" /></svg>
                </div>
                <h3>Shared AI infrastructure</h3>
                <p>A shared AI platform that accelerates regulated workflows across multiple life-science domains.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4v8M4 24h8M36 24h8M24 36v8" /><circle cx="24" cy="24" r="10" /><path d="M18 24a6 6 0 0 1 12 0" /></svg>
                </div>
                <h3>Configurable rule packs</h3>
                <p>Domain-specific criteria, version tracking and evidence-linked assessment workflows.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 34V22l10-10 10 10v12" /><path d="M20 34v-8h8v8" /><path d="M4 44h40" /></svg>
                </div>
                <h3>Private deployment approach</h3>
                <p>Deployment designed around the partner&rsquo;s infrastructure, data-handling and security requirements.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="18" /><path d="M24 14v10l7 7" /></svg>
                </div>
                <h3>Evaluation-led development</h3>
                <p>Benchmark design, expert-labelled reference decisions, acceptance criteria and documented results.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 40l8-16 8 10 8-20 8 12" /><rect x="6" y="6" width="36" height="36" rx="3" /></svg>
                </div>
                <h3>Research collaboration</h3>
                <p>Potential co-authorship on jointly produced benchmarks and publications, subject to agreed scope and authorship criteria.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* What we're looking for */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow sec-green">What we&rsquo;re looking for</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">Strong collaboration proposals share these traits</h2>
          </ScrollReveal>

          <div className="criteria-grid">
            <ScrollReveal delay={0.1}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>A real compliance pain point</h3>
                  <p>A specific compliance or evidence-review problem.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Regulated domain</h3>
                  <p>A regulated setting such as pharma, biotech, medical devices, clinical research, health data or biosecurity.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Willingness to co-develop</h3>
                  <p>A partner willing to co-design and evaluate the workflow.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Sample data or representative documents</h3>
                  <p>Representative documents or a safe, approved route to sample data.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>A route to production</h3>
                  <p>A plausible route from pilot to operational deployment.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Open to co-funding applications</h3>
                  <p>Interest in co-funding or grant applications where appropriate.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Tell us about your project */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow sec-blue">Get started</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">Tell us about your project</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="lede" style={{ maxWidth: "56ch" }}>
              Email <a href="mailto:pooja@hridhaan.ai">pooja@hridhaan.ai</a> with
              a short description of your workflow, what you would like to improve
              and whether you are open to co-funding. No confidential data at this stage.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* What's next */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow sec-violet">What happens next</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">From first email to running pilot</h2>
          </ScrollReveal>

          <div className="collab-steps">
            <ScrollReveal delay={0.1}>
              <div className="collab-step">
                <div className="collab-step-num">1</div>
                <div>
                  <h3>Discovery call</h3>
                  <p>We respond within one week. A short call to understand your workflow and assess mutual fit.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="collab-step">
                <div className="collab-step-num">2</div>
                <div>
                  <h3>Scope and agree</h3>
                  <p>Define the intended use, data boundaries, evaluation criteria and pilot scope under NDA.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="collab-step">
                <div className="collab-step-num">3</div>
                <div>
                  <h3>Build and validate</h3>
                  <p>Deploy in your environment, test against representative workflows, review findings with domain experts.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="plain">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Questions</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">Frequently asked</h2>
          </ScrollReveal>

          <div className="faq-list">
            <ScrollReveal delay={0.1}>
              <div className="faq-item">
                <h3>Do I need to pay anything for a pilot?</h3>
                <p>Not necessarily. Depending on the scope and available funding, pilots may be co-funded through grants or structured as joint projects with agreed contributions from each party.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="faq-item">
                <h3>How is intellectual property handled?</h3>
                <p>The parties should distinguish pre-existing background IP, partner data and domain knowledge, platform core IP, new rule packs and jointly produced benchmark outputs. Ownership, licences, publication rights and permitted reuse should be agreed in the collaboration agreement before work begins.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="faq-item">
                <h3>Can we co-apply for EU or Norwegian funding?</h3>
                <p>Potentially. Relevant opportunities may include EIT Health, Horizon Europe, Innovasjon Norge and the Research Council of Norway. Eligibility and programme fit must be checked for each call.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta band-blue">
        <div className="wrap">
          <ScrollReveal>
            <h2>Have a workflow worth validating?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <p>Send a short outline to pooja@hridhaan.ai. We aim to respond to collaboration proposals within one week.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <a href="mailto:pooja@hridhaan.ai" className="btn lg">pooja@hridhaan.ai</a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
