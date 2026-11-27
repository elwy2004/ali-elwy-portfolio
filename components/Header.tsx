"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { mainProjects } from "@/lib/projects";
import TLink from "./TLink";

function useCairoTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

export default function Header() {
  const path = usePathname();
  const time = useCairoTime();
  const nav = [
    { href: "/work", label: "Work", n: mainProjects.length },
    { href: "/about", label: "About" },
    { href: "/about#contact", label: "Contact" },
  ];
  return (
    <header className="hdr">
      <TLink href="/" className="hdr-name" aria-label={`${site.name} — home`}>
        {site.studio || site.name}
        <small>{site.studio ? site.name : "Portfolio ’24—’26"}</small>
      </TLink>
      <nav className="hdr-nav" aria-label="Main">
        {nav.map((n) => (
          <TLink key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>
            {n.label}
            {n.n && <sup>{String(n.n).padStart(2, "0")}</sup>}
          </TLink>
        ))}
      </nav>
      <div className="hdr-meta">
        <span className="hdr-avail">
          <i className="hdr-dot" />
          Available
        </span>
        <span suppressHydrationWarning>Cairo {time}</span>
      </div>
    </header>
  );
}
