"use client";

import { useState } from "react";
import type { Category, Project } from "@/lib/types";
import MediaView from "./MediaView";
import TLink from "./TLink";

export default function WorkGrid({ items, categories }: { items: Project[]; categories: Category[] }) {
  const [f, setF] = useState<Category | "All">("All");
  const shown = items.filter((p) => f === "All" || p.category === f);
  const count = (c: Category) => items.filter((p) => p.category === c).length;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by category">
        <button aria-pressed={f === "All"} onClick={() => setF("All")}>
          All<sup>{items.length}</sup>
        </button>
        {categories.map((c) => (
          <button key={c} aria-pressed={f === c} onClick={() => setF(c)}>
            {c}
            <sup>{count(c)}</sup>
          </button>
        ))}
      </div>
      <div className="mosaic">
        {shown.map((p, k) => (
          <TLink
            key={p.slug}
            href={`/work/${p.slug}`}
            color={p.accent}
            label={p.short}
            className="tile in"
            data-cursor="Open"
            style={{ "--accent": p.accent } as React.CSSProperties}
          >
            <MediaView m={p.cover} className="zoom" ratio={k % 3 === 1 ? "4 / 5" : k % 3 === 2 ? "1 / 1" : "16 / 11"} label={false} />
            <div className="tile-cap">
              <h3>
                <span className="mono accent" style={{ display: "block", marginBottom: 6 }}>
                  {p.no} — {p.category}
                </span>
                {p.parent ? `Alta Vida — ${p.title}` : p.short}
              </h3>
              <span style={{ display: "flex", gap: 6 }}>
                {p.latest && <span className="tag" data-s="New">New</span>}
                <span className="tag" data-s={p.status}>{p.status}</span>
              </span>
            </div>
            <p className="muted" style={{ marginTop: 8, maxWidth: "46ch", fontSize: ".95rem" }}>{p.tagline}</p>
          </TLink>
        ))}
      </div>
    </>
  );
}
