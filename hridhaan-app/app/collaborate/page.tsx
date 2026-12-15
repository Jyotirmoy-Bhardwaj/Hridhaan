import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Collaborate",
  description:
    "Propose a collaboration with Hridhaan.ai — AI-powered compliance infrastructure for regulated life sciences.",
};

export default function Collaborate() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Work with us</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h1>Collaboration proposals</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede" style={{ maxWidth: "56ch" }}>
              Regulated industries spend thousands of hours on manual document
              review. We are building infrastructure to reduce that burden
              and looking for partners who know the domain.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.18}>
            <p style={{ marginTop: "var(--s3)" }}>
              We&rsquo;re looking for pilot partners, domain collaborators, and
              co-applicants for funded research. Reach us anytime at{" "}
              <a href="mailto:hello@hridhaan.ai">hello@hridhaan.ai</a>.
            </p>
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
                <h3>Agentic document review</h3>
                <p>NeuroHelix AI reads every document, maps it against a dated rulebook, and returns cited findings with a full audit trail.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M24 4v8M4 24h8M36 24h8M24 36v8" /><circle cx="24" cy="24" r="10" /><path d="M18 24a6 6 0 0 1 12 0" /></svg>
                </div>
                <h3>Biosecurity screening</h3>
                <p>Dual-use risk identification, GDPR compliance checks, and regulatory alignment built into the pipeline from day one.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 34V22l10-10 10 10v12" /><path d="M20 34v-8h8v8" /><path d="M4 44h40" /></svg>
                </div>
                <h3>Your cloud, your data</h3>
                <p>Single-tenant cloud deployment. Data never leaves your infrastructure. GxP-ready validation documentation generated automatically.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="18" /><path d="M24 14v10l7 7" /></svg>
                </div>
                <h3>PhD-led team</h3>
                <p>Founded by two PhDs with backgrounds in AI, economics, and life-sciences consulting. We understand research rigour and regulatory reality.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <div className="collab-bring">
                <div className="collab-icon">
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 40l8-16 8 10 8-20 8 12" /><rect x="6" y="6" width="36" height="36" rx="3" /></svg>
                </div>
                <h3>Co-authorship and open benchmarks</h3>
                <p>We publish evaluation benchmarks openly. Collaborators get co-authorship on published results and input into the product roadmap.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow sec-violet">Why collaborate instead of buying</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">What makes this different from a vendor contract</h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="compare-table">
              <div className="compare-header">
                <div className="compare-cell compare-label"></div>
                <div className="compare-cell compare-col-head">Traditional vendor</div>
                <div className="compare-cell compare-col-head compare-highlight">Hridhaan.ai collaboration</div>
              </div>
              <div className="compare-row">
                <div className="compare-cell compare-label">Relationship</div>
                <div className="compare-cell">License fee, support tickets</div>
                <div className="compare-cell compare-highlight">Joint project, shared milestones</div>
              </div>
              <div className="compare-row">
                <div className="compare-cell compare-label">Your input</div>
                <div className="compare-cell">Feature requests in a backlog</div>
                <div className="compare-cell compare-highlight">Domain expertise shapes the product</div>
              </div>
              <div className="compare-row">
                <div className="compare-cell compare-label">Cost model</div>
                <div className="compare-cell">Annual subscription</div>
                <div className="compare-cell compare-highlight">Co-funded pilot, grant-eligible</div>
              </div>
              <div className="compare-row">
                <div className="compare-cell compare-label">IP</div>
                <div className="compare-cell">Vendor retains all IP</div>
                <div className="compare-cell compare-highlight">Co-authorship on benchmarks, shared learnings</div>
              </div>
              <div className="compare-row">
                <div className="compare-cell compare-label">Outcome</div>
                <div className="compare-cell">A tool that may or may not fit</div>
                <div className="compare-cell compare-highlight">A system tested on your real workflows</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* What we're looking for */}
      <section className="plain">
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
                  <p>You have a document review, risk assessment, or regulatory reporting process that takes too long or misses too much.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Regulated domain</h3>
                  <p>Pharma, biotech, medical devices, clinical research, health data, or biosecurity. The system is designed for domains with strict evidence requirements.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Willingness to co-develop</h3>
                  <p>You can dedicate a domain expert for feedback cycles. We build, you validate. Mutual commitment with clear milestones.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Sample data or representative documents</h3>
                  <p>Anonymised or synthetic is fine. We need real-world document structures to train and validate rule packs against.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>A route to production</h3>
                  <p>If the pilot works, there is a realistic path to deploying it in your organisation or funding it further.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="criteria-item yes">
                <span className="criteria-icon">&#10003;</span>
                <div>
                  <h3>Open to co-funding applications</h3>
                  <p>We actively pursue EU and Norwegian grants. Joint applications are often eligible for higher funding rates and broader programme access.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Out of scope */}
      <section style={{ background: "var(--dark-2)" }}>
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Out of scope</div></ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="sec">What we don&rsquo;t do</h2>
          </ScrollReveal>

          <div className="criteria-grid compact">
            <ScrollReveal delay={0.1}>
              <div className="criteria-item no">
                <span className="criteria-icon">&times;</span>
                <div>
                  <h3>General-purpose chatbots</h3>
                  <p>We build structured compliance infrastructure, not conversational AI assistants.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="criteria-item no">
                <span className="criteria-icon">&times;</span>
                <div>
                  <h3>Unregulated industries</h3>
                  <p>Our engine is designed for domains where evidence trails and audit logs are non-negotiable.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="criteria-item no">
                <span className="criteria-icon">&times;</span>
                <div>
                  <h3>Pure research with no deployment path</h3>
                  <p>We publish benchmarks, but every collaboration must have a realistic route to production use.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="criteria-item no">
                <span className="criteria-icon">&times;</span>
                <div>
                  <h3>Data hosting or storage services</h3>
                  <p>NeuroHelix deploys inside your cloud. We don&rsquo;t hold your data.</p>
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
              Send a short outline to{" "}
              <a href="mailto:hello@hridhaan.ai">hello@hridhaan.ai</a>. It
              doesn&rsquo;t need to be polished &mdash; a few paragraphs is enough
              to start the conversation.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.14}>
            <div className="outline-box">
              <h3>What to include</h3>
              <ol>
                <li><strong>Your organisation</strong> &mdash; name, sector, and size</li>
                <li><strong>The problem</strong> &mdash; which compliance or review process is painful today</li>
                <li><strong>Current workflow</strong> &mdash; how it works now (manual review, existing tools, volume)</li>
                <li><strong>What success looks like</strong> &mdash; what would a working pilot prove for you</li>
                <li><strong>Data availability</strong> &mdash; can you share sample or anonymised documents</li>
                <li><strong>Funding interest</strong> &mdash; are you open to co-applying for grants (EU, national, or other)</li>
              </ol>
              <p className="outline-note">
                Please do not include confidential information at this stage.
                If there is mutual interest, we sign a two-way NDA before going deeper.
              </p>
            </div>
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
                  <h3>Open conversation</h3>
                  <p>We reply within a week. A 30-minute call to understand your problem and check mutual fit.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="collab-step">
                <div className="collab-step-num">2</div>
                <div>
                  <h3>Scope and NDA</h3>
                  <p>If there is a fit, we sign a two-way confidentiality agreement and define a pilot scope together.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="collab-step">
                <div className="collab-step-num">3</div>
                <div>
                  <h3>Joint pilot proposal</h3>
                  <p>A work plan with milestones, go/no-go gates, and clear deliverables. If a grant fits, we co-apply.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="collab-step">
                <div className="collab-step-num">4</div>
                <div>
                  <h3>Build and validate</h3>
                  <p>We deploy on your infrastructure, run against real workflows, and iterate on findings with your domain experts.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <div className="collab-step">
                <div className="collab-step-num">5</div>
                <div>
                  <h3>Publish and scale</h3>
                  <p>Results are benchmarked, co-authored if applicable, and the pilot transitions to a production deployment or next funding stage.</p>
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
                <p>Not necessarily. Most pilots are co-funded through grants or structured as a joint project where both sides invest time. We discuss cost-sharing openly during scoping.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <div className="faq-item">
                <h3>How is intellectual property handled?</h3>
                <p>Your data and domain knowledge remain yours. NeuroHelix AI&rsquo;s core engine remains ours. Jointly developed rule packs and benchmark results are co-owned, with terms agreed in the collaboration agreement.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.18}>
              <div className="faq-item">
                <h3>Can we co-apply for EU or Norwegian funding?</h3>
                <p>Yes. We actively target EIT Health, Horizon Europe, Innovasjon Norge, and Forskningsradet programmes. A joint application is often stronger than applying alone.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.22}>
              <div className="faq-item">
                <h3>What stage is NeuroHelix AI at?</h3>
                <p>The core engine is built and demo-ready. We are seeking pilot partners to validate it on real-world workflows before scaling.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.26}>
              <div className="faq-item">
                <h3>Do you work with academic institutions?</h3>
                <p>Yes. University research groups are well-suited partners, particularly for co-authoring evaluation benchmarks and accessing grant programmes that require an academic consortium member.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="faq-item">
                <h3>Where are you based?</h3>
                <p>Norway. We work with partners across Europe and are open to international collaborations where regulatory alignment exists (EU, EEA, UK).</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta band-blue">
        <div className="wrap">
          <ScrollReveal>
            <h2>Ready to explore a collaboration?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <p>Send a short outline to get the conversation started. We respond to every proposal within one week.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.12}>
            <a href="mailto:hello@hridhaan.ai" className="btn lg">hello@hridhaan.ai</a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
