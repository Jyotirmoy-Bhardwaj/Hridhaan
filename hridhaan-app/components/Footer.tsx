import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <span className="brand">Hridhaan.ai</span>
          <div className="foot-cta">
            <Link className="btn" href="/contact">Book a call</Link>
            <Link className="btn ghost" href="/product">Product</Link>
          </div>
        </div>

        <div className="foot-cols">
          <div>
            <h4>Platform</h4>
            <ul>
              <li><Link href="/#output">Output</Link></li>
              <li><Link href="/#assurance">Assurance</Link></li>
              <li><Link href="/how-it-works">How it works</Link></li>
            </ul>
          </div>
          <div>
            <h4>Rule packs</h4>
            <ul>
              <li><Link href="/product#dual-use">HelixGuard</Link></li>
              <li><Link href="/product#export-control">HelixGate</Link></li>
              <li><Link href="/product#pharmacovigilance">HelixSignal</Link></li>
              <li><Link href="/product#csr">HelixStudy</Link></li>
              <li><Link href="/product#submission">HelixProof</Link></li>
              <li><Link href="/product#capa">HelixTrace</Link></li>
              <li><Link href="/product#risk-register">HelixRisk</Link></li>
              <li><Link href="/product#literature">HelixWatch</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/trust">Trust &amp; Governance</Link></li>
              <li><Link href="/how-it-works">How it works</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:pooja@hridhaan.ai">pooja@hridhaan.ai</a></li>
              <li><Link href="/contact">Book a call</Link></li>
            </ul>
          </div>
        </div>

        <div className="foot-legal">
          <span>&copy; 2026 Hridhaan AS &middot; Org.nr. 939 108 882 &middot; Norway</span>
          <span className="set">
            <span>DPA and sub-processor list available on request</span>
            <Link href="/">hridhaan.ai</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
