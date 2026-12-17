"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

const domains = [
  {
    domain: "Biosecurity & trade compliance",
    items: [
      { href: "/product#dual-use", icon: "shield", title: "Dual-use screening", desc: "Research proposals & protocols" },
      { href: "/product#export-control", icon: "export", title: "Export-control screening", desc: "Technical content & transfers" },
    ],
  },
  {
    domain: "Clinical & regulatory",
    items: [
      { href: "/product#pharmacovigilance", icon: "pulse", title: "Adverse-event triage", desc: "Case review & narrative drafting" },
      { href: "/product#csr", icon: "docs", title: "CSR consistency checks", desc: "Clinical study reports" },
      { href: "/product#submission", icon: "clip", title: "Submission checks", desc: "Cross-module contradiction detection" },
    ],
  },
  {
    domain: "Quality & risk",
    items: [
      { href: "/product#capa", icon: "clip", title: "Quality-investigation review", desc: "Evidence assembly for investigations" },
      { href: "/product#risk-register", icon: "clip", title: "Risk-register support", desc: "Continuous review against ICH Q9" },
    ],
  },
  {
    domain: "Safety",
    items: [
      { href: "/product#literature", icon: "pulse", title: "Literature screening", desc: "Product safety signals" },
    ],
  },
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
        <Link className="brand" href="/">Hridhaan.ai</Link>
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
              {domains.map((d) => (
                <div key={d.domain} className="menu-domain">
                  <div className="menu-head">{d.domain}</div>
                  {d.items.map((item) => (
                    <Link className="mi" href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                      <span className="mi-ic"><MenuIcon icon={item.icon} /></span>
                      <span className="mi-t"><b>{item.title}</b><span>{item.desc}</span></span>
                    </Link>
                  ))}
                </div>
              ))}
              <Link className="mi all" href="/product" onClick={() => setMenuOpen(false)}>All use cases &rarr;</Link>
            </div>
          </div>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/trust">Trust</Link>
          <Link href="/collaborate">Collaborate</Link>
          <Link href="/about">About</Link>
        </div>
        <div className="nav-spacer" />
        <Link className="btn" href="/contact">Book a call</Link>
      </div>
    </nav>
  );
}
