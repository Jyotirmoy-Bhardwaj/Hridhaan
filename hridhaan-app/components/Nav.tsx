"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

const rulePackLinks = [
  { href: "/product#pharmacovigilance", icon: "pulse", title: "HelixSignal", desc: "90-day bottleneck in adverse event case processing" },
  { href: "/product#csr", icon: "docs", title: "HelixStudy", desc: "500-page reports reviewed by exhausted statisticians" },
  { href: "/product#submission", icon: "clip", title: "HelixProof", desc: "One contradiction buried across thousands of pages" },
  { href: "/product#capa", icon: "clip", title: "HelixTrace", desc: "Evidence assembly takes longer than the investigation" },
  { href: "/product#risk-register", icon: "shield", title: "HelixRisk", desc: "Risk registers live in spreadsheets and fall out of date" },
  { href: "/product#literature", icon: "export", title: "HelixWatch", desc: "New publications outpace human review capacity" },
];

function MenuIcon({ icon }: { icon: string }) {
  const paths: Record<string, React.ReactNode> = {
    shield: <><path d="M12 3 4.5 6v5.5c0 4.4 3.1 8.3 7.5 9.5 4.4-1.2 7.5-5.1 7.5-9.5V6z" /><circle cx="12" cy="11.5" r="2.4" /></>,
    export: <><path d="M3 8.5 10 5l7 3.5-7 3.5z" /><path d="M3 8.5v7L10 19l7-3.5v-7" /><path d="M10 12v7" /><path d="M20.5 3v18" strokeDasharray="2.5 2.5" /></>,
    pulse: <path d="M3 12h3.5l2-5.5 3.5 11 2.5-6.5H21" />,
    clip: <><path d="M9 4h6v3H9z" /><path d="M15 5.5h3v15H6v-15h3" /><path d="M9 13.5l2 2 4-4" /></>,
    docs: <><path d="M6.5 3h7l4 4v10h-11z" /><path d="M13.5 3v4h4" /><path d="M3.5 7v14h11" /></>,
  };
  return <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">{paths[icon]}</svg>;
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
      <div className="wrap">
        <Link className="brand" href="/">NeuroHelix</Link>
        <div className="nav-links">
          <div className={`has-menu${menuOpen ? " open" : ""}`} ref={menuRef}>
            <button
              className="menu-trigger"
              aria-expanded={menuOpen}
              onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
            >
              Product
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
            </button>
            <div className="menu-panel">
              <div className="menu-head">Rule packs</div>
              {rulePackLinks.map((rp) => (
                <Link className="mi" href={rp.href} key={rp.href} onClick={() => setMenuOpen(false)}>
                  <span className="mi-ic"><MenuIcon icon={rp.icon} /></span>
                  <span className="mi-t"><b>{rp.title}</b><span>{rp.desc}</span></span>
                </Link>
              ))}
              <Link className="mi all" href="/product" onClick={() => setMenuOpen(false)}>All products &rarr;</Link>
            </div>
          </div>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/about">About</Link>
        </div>
        <div className="nav-spacer" />
        <a className="btn" href="mailto:hello@hridhaan.ai?subject=Hridhaan%20assessment%20engagement">Book a call</a>
      </div>
    </nav>
  );
}
