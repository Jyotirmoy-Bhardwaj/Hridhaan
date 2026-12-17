const items = [
  { bold: "July 2026", text: "US policy on high-risk life sciences research rewritten, the third revision since 2024" },
  { bold: "EU Biotech Act", text: "extends biosecurity duties from funders to companies and laboratories" },
  { bold: "EU 2021/821", text: "record-keeping obligations cover intangible technology transfer, not only goods" },
  { bold: "21 CFR Part 11", text: "audit trails and e-signature required on regulated electronic records" },
  { bold: "Rule packs are date-stamped", text: "every assessment records the framework version in force on the day" },
];

function Track({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="track" aria-hidden={ariaHidden || undefined}>
      {items.map((item, i) => (
        <span className="item" key={i}>
          <b>{item.bold}</b> &mdash; {item.text}
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="rail">
        <Track />
        <Track ariaHidden />
      </div>
    </div>
  );
}
