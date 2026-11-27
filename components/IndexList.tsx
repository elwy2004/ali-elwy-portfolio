"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/types";
import TLink from "./TLink";

/** Archive table; a preview of the work floats under the cursor on hover. */
export default function IndexList({ items }: { items: Project[] }) {
  const [img, setImg] = useState<string | null>(null);
  const prev = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      if (prev.current) prev.current.style.left = `${cx}px`;
      if (prev.current) prev.current.style.top = `${cy}px`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="index" onPointerLeave={() => setImg(null)}>
      <div className="index-head mono" aria-hidden>
        <span>Nº</span>
        <span>Project</span>
        <span>Client</span>
        <span>Discipline</span>
        <span>Year</span>
        <span>Status</span>
      </div>
      {items.map((p) => (
        <TLink
          key={p.slug}
          href={`/work/${p.slug}`}
          color={p.accent}
          label={p.short}
          className="index-row"
          style={{ "--row-accent": p.accent } as React.CSSProperties}
          onPointerEnter={() => setImg(p.thumb)}
          data-cursor="Open"
        >
          <span className="mono muted">{p.no}</span>
          <span className="t">
            {p.parent ? <><span className="muted">↳ </span>{p.title}</> : p.short}
            {p.latest && <span className="tag" data-s="New" style={{ marginLeft: 10, verticalAlign: "middle" }}>New</span>}
          </span>
          <span className="muted">{p.client}</span>
          <span className="muted">{p.disciplines.slice(0, 2).join(", ")}</span>
          <span className="mono muted">{p.year.replace(" — ", "–")}</span>
          <span><span className="tag" data-s={p.status}>{p.status}</span></span>
        </TLink>
      ))}
      <div className={`index-preview ${img ? "on" : ""}`} ref={prev} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {img && <img src={img} alt="" />}
      </div>
    </div>
  );
}
