import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Book a discovery call",
  description:
    "Tell us about your regulated workflow. We review your process, agree success criteria and scope a pilot.",
};

export default function Contact() {
  return (
    <>
      <header className="page-head">
        <div className="wrap">
          <ScrollReveal><div className="eyebrow">Get in touch</div></ScrollReveal>
          <ScrollReveal delay={0.06}><h1>Book a discovery call</h1></ScrollReveal>
          <ScrollReveal delay={0.12}>
            <p className="lede" style={{ maxWidth: "56ch" }}>
              Tell us about the workflow you want to accelerate. We review your
              process, discuss your deployment and evaluation needs, and scope
              a pilot with success criteria agreed in writing.
            </p>
          </ScrollReveal>
        </div>
      </header>

      <section className="plain">
        <div className="wrap" style={{ maxWidth: "720px" }}>
          <ScrollReveal>
            <ContactForm />
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p style={{ marginTop: "var(--s4)", color: "var(--dark-text)" }}>
              Prefer email? Write to{" "}
              <a href="mailto:pooja@hridhaan.ai">pooja@hridhaan.ai</a>. We aim
              to respond within one week.
            </p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
