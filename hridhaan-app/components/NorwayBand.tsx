import ScrollReveal from "@/components/ui/ScrollReveal";

export default function NorwayBand() {
  return (
    <section className="norway-band">
      <div className="band-bg" aria-hidden="true" />
      <div className="band-overlay" aria-hidden="true" />
      <div className="wrap">
        <ScrollReveal><div className="eyebrow">Based in Norway</div></ScrollReveal>
        <ScrollReveal delay={0.06}><h2 className="sec">Engineered in Norway. Working with partners worldwide.</h2></ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="lede">
            European data-protection expectations and deployment boundaries are
            part of our design assumptions, not an afterthought. We work with
            partners across Europe and internationally where the regulatory
            context fits.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
