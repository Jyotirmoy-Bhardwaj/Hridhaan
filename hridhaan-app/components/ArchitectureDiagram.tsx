export default function ArchitectureDiagram() {
  return (
    <figure className="arch">
      <svg className="arch-wide" viewBox="0 36 1120 330" role="img" aria-labelledby="arch-t">
        <title id="arch-t">Documents enter the pipeline inside your tenant, are mapped to a dated rule pack, and leave as a cited evidence pack routed to a named reviewer.</title>
        <defs>
          <marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>
        <g className="a-in">
          <g className="doc-in">
            <rect x="18" y="150" width="86" height="108" rx="6" />
            <rect x="28" y="140" width="86" height="108" rx="6" />
            <rect x="38" y="130" width="86" height="108" rx="6" />
            <line x1="54" y1="156" x2="108" y2="156" />
            <line x1="54" y1="172" x2="108" y2="172" />
            <line x1="54" y1="188" x2="92" y2="188" />
          </g>
          <text className="lbl" x="18" y="288">Proposals, protocols,</text>
          <text className="lbl" x="18" y="304">technical files</text>
        </g>
        <line className="flow f1" x1="132" y1="184" x2="176" y2="184" markerEnd="url(#ah)" />
        <g className="a-tenant">
          <rect className="tenant" x="188" y="52" width="626" height="296" rx="12" />
          <text className="tenant-lbl" x="208" y="80">YOUR TENANT — DOCUMENTS NEVER LEAVE</text>
        </g>
        <g className="a-s s1">
          <rect className="stepbox" x="212" y="140" width="132" height="70" rx="8" />
          <text className="st-n" x="228" y="166">01</text><text className="st-t" x="228" y="190">Read</text>
        </g>
        <line className="flow f2" x1="348" y1="175" x2="356" y2="175" markerEnd="url(#ah)" />
        <g className="a-s s2">
          <rect className="stepbox" x="360" y="140" width="132" height="70" rx="8" />
          <text className="st-n" x="376" y="166">02</text><text className="st-t" x="376" y="190">Map</text>
        </g>
        <line className="flow f3" x1="496" y1="175" x2="504" y2="175" markerEnd="url(#ah)" />
        <g className="a-s s3">
          <rect className="stepbox" x="508" y="140" width="132" height="70" rx="8" />
          <text className="st-n" x="524" y="166">03</text><text className="st-t" x="524" y="190">Cite</text>
        </g>
        <line className="flow f4" x1="644" y1="175" x2="652" y2="175" markerEnd="url(#ah)" />
        <g className="a-s s4">
          <rect className="stepbox" x="656" y="140" width="132" height="70" rx="8" />
          <text className="st-n" x="672" y="166">04</text><text className="st-t" x="672" y="190">Record</text>
        </g>
        <g className="a-chip">
          <rect className="chip" x="336" y="256" width="180" height="46" rx="7" />
          <text className="chip-t" x="352" y="275">rule pack  v1.4.2</text>
          <text className="chip-s" x="352" y="292">dated · signed · pinned</text>
          <line className="dash" x1="426" y1="254" x2="426" y2="214" markerEnd="url(#ah)" />
        </g>
        <line className="flow f5" x1="822" y1="184" x2="866" y2="184" markerEnd="url(#ah)" />
        <g className="a-out">
          <rect className="out" x="874" y="118" width="228" height="132" rx="9" />
          <text className="out-h" x="896" y="148">Evidence pack</text>
          <text className="out-l" x="896" y="176">Findings, each cited</text>
          <text className="out-l" x="896" y="198">Framework version applied</text>
          <text className="out-l" x="896" y="220">Full audit record</text>
          <text className="lbl" x="874" y="282">Routed to a named</text>
          <text className="lbl" x="874" y="298">reviewer, who signs</text>
        </g>
      </svg>

      <svg className="arch-tall" viewBox="0 0 340 870" role="img" aria-labelledby="arch-t2">
        <title id="arch-t2">Documents enter the pipeline inside your tenant, are mapped to a dated rule pack, and leave as a cited evidence pack routed to a named reviewer.</title>
        <defs>
          <marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>
        <g className="a-in">
          <g className="doc-in">
            <rect x="126" y="40" width="78" height="96" rx="6" />
            <rect x="134" y="32" width="78" height="96" rx="6" />
            <rect x="142" y="24" width="78" height="96" rx="6" />
            <line x1="156" y1="48" x2="206" y2="48" />
            <line x1="156" y1="64" x2="206" y2="64" />
            <line x1="156" y1="80" x2="188" y2="80" />
          </g>
          <text className="lbl mid" x="170" y="154">Proposals, protocols,</text>
          <text className="lbl mid" x="170" y="170">technical files</text>
        </g>
        <line className="flow" x1="170" y1="184" x2="170" y2="208" markerEnd="url(#ah2)" />
        <g className="a-tenant">
          <rect className="tenant" x="16" y="216" width="308" height="432" rx="12" />
          <text className="tenant-lbl sm" x="28" y="242">YOUR TENANT — DOCUMENTS NEVER LEAVE</text>
        </g>
        <g className="a-s s1">
          <rect className="stepbox" x="64" y="264" width="210" height="60" rx="8" />
          <text className="st-n" x="80" y="288">01</text><text className="st-t" x="80" y="311">Read</text>
        </g>
        <line className="flow" x1="88" y1="324" x2="88" y2="344" markerEnd="url(#ah2)" />
        <g className="a-s s2">
          <rect className="stepbox" x="64" y="346" width="210" height="60" rx="8" />
          <text className="st-n" x="80" y="370">02</text><text className="st-t" x="80" y="393">Map</text>
        </g>
        <g className="a-chip">
          <line className="dash" x1="192" y1="406" x2="192" y2="424" />
          <rect className="chip" x="110" y="424" width="164" height="42" rx="7" />
          <text className="chip-t" x="126" y="442">rule pack  v1.4.2</text>
          <text className="chip-s sm" x="126" y="458">dated · signed · pinned</text>
        </g>
        <line className="flow" x1="88" y1="406" x2="88" y2="482" markerEnd="url(#ah2)" />
        <g className="a-s s3">
          <rect className="stepbox" x="64" y="484" width="210" height="60" rx="8" />
          <text className="st-n" x="80" y="508">03</text><text className="st-t" x="80" y="531">Cite</text>
        </g>
        <line className="flow" x1="88" y1="544" x2="88" y2="564" markerEnd="url(#ah2)" />
        <g className="a-s s4">
          <rect className="stepbox" x="64" y="566" width="210" height="60" rx="8" />
          <text className="st-n" x="80" y="590">04</text><text className="st-t" x="80" y="613">Record</text>
        </g>
        <line className="flow" x1="170" y1="648" x2="170" y2="674" markerEnd="url(#ah2)" />
        <g className="a-out">
          <rect className="out" x="40" y="684" width="260" height="122" rx="9" />
          <text className="out-h" x="60" y="712">Evidence pack</text>
          <text className="out-l" x="60" y="738">Findings, each cited</text>
          <text className="out-l" x="60" y="760">Framework version applied</text>
          <text className="out-l" x="60" y="782">Full audit record</text>
          <text className="lbl" x="40" y="834">Routed to a named</text>
          <text className="lbl" x="40" y="850">reviewer, who signs</text>
        </g>
      </svg>
    </figure>
  );
}
