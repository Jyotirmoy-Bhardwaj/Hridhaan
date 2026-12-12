import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <span className="brand">NeuroHelix <span className="dot">by Hridhaan.ai</span></span>
          <div className="foot-cta">
            <a className="btn" href="mailto:hello@hridhaan.ai?subject=Hridhaan%20assessment%20engagement">Book a call</a>
            <Link className="btn ghost" href="/product">Product</Link>
          </div>
        </div>

        <div className="foot-cols">
          <div>
            <h4>Product</h4>
            <ul>
              <li><Link href="/#output">What it produces</Link></li>
              <li><Link href="/#architecture">Architecture</Link></li>
              <li><Link href="/#rule-packs">Rule packs</Link></li>
              <li><Link href="/#assurance">Assurance</Link></li>
            </ul>
          </div>
          <div>
            <h4>Rule packs</h4>
            <ul>
              <li><Link href="/product#pharmacovigilance">HelixSignal</Link></li>
              <li><Link href="/product#csr">HelixStudy</Link></li>
              <li><Link href="/product#submission">HelixProof</Link></li>
              <li><Link href="/product#capa">HelixTrace</Link></li>
              <li><Link href="/product#risk-register">HelixRisk</Link></li>
              <li><Link href="/product#literature">HelixWatch</Link></li>
              <li><Link href="/product#dual-use">HelixGuard</Link></li>
              <li><Link href="/product#export-control">HelixGate</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/about#manifesto">Manifesto</Link></li>
              <li><Link href="/about#track-record">Track record</Link></li>
              <li><Link href="/about#how-we-work">How we work</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hello@hridhaan.ai">hello@hridhaan.ai</a></li>
              <li><a href="mailto:hello@hridhaan.ai?subject=Hridhaan%20assessment%20engagement">Book a call</a></li>
            </ul>
          </div>
        </div>

        <div className="foot-legal">
          <span>&copy; 2026 HridhaanAI Systems</span>
          <span className="set">
            <span>DPA and sub-processor list available on request</span>
            <Link href="/">hridhaan.ai</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
