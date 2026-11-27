export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <div className="marquee-item display" aria-hidden={hidden}>
      {items.map((t, k) => (
        <span key={t} style={{ display: "contents" }}>
          <span className={k % 2 ? "serif" : ""}>{t}</span>
          <i />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
