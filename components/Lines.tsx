/** Masked line-by-line reveal. Pass the lines explicitly so breaks are art-directed. */
export default function Lines({
  lines,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  delay?: number;
}) {
  return (
    <Tag className={`lines ${className}`} style={{ "--d": `${delay}s` } as React.CSSProperties}>
      {lines.map((l, i) => (
        <span key={i}>
          <span style={{ "--i": i } as React.CSSProperties}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
