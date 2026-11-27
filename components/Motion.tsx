"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────────────────────────
   One client provider for everything that moves:
   smooth scroll, reveal-on-view, parallax, magnetic buttons,
   the custom cursor and the curtain page transition.
   ───────────────────────────────────────────────────────────── */

type Go = (href: string, opts?: { color?: string; label?: string }) => void;
const Ctx = createContext<{ go: Go }>({ go: () => {} });
export const useGo = () => useContext(Ctx).go;

let lenis: Lenis | null = null;

export default function Motion({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [curtain, setCurtain] = useState<{ state: "" | "is-in" | "is-out"; color?: string; label?: string }>({ state: "" });
  const pending = useRef(false);

  /* smooth scroll + parallax */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, anchors: true });
    }
    let raf = 0;
    const tick = (t: number) => {
      lenis?.raf(t);
      parallax();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  /* reveal + magnetic, re-scanned on every route */
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]:not(.in), .lines:not(.in)"));
    let fired = false;
    const io = new IntersectionObserver(
      (entries) => {
        fired = true;
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // environments that never call back (headless renderers): just show everything
    const safety = window.setTimeout(() => {
      if (!fired) els.forEach((el) => el.classList.add("in"));
    }, 1500);

    const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const offs = mags.map((m) => {
      const move = (e: PointerEvent) => {
        const r = m.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
        m.style.transform = `translate(${x}px, ${y}px)`;
      };
      const leave = () => {
        m.style.transition = "transform .8s cubic-bezier(.19,1,.22,1)";
        m.style.transform = "";
        window.setTimeout(() => (m.style.transition = ""), 800);
      };
      m.addEventListener("pointermove", move);
      m.addEventListener("pointerleave", leave);
      return () => {
        m.removeEventListener("pointermove", move);
        m.removeEventListener("pointerleave", leave);
      };
    });

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
      offs.forEach((f) => f());
    };
  }, [pathname]);

  /* curtain: cover → navigate → uncover on the new route */
  const go: Go = useCallback(
    (href, opts = {}) => {
      if (href === pathname) return;
      pending.current = true;
      setCurtain({ state: "is-in", color: opts.color, label: opts.label });
      window.setTimeout(() => router.push(href), 620);
    },
    [pathname, router],
  );

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    if (!pending.current) return;
    pending.current = false;
    const t1 = window.setTimeout(() => setCurtain((c) => ({ ...c, state: "is-out" })), 120);
    const t2 = window.setTimeout(() => setCurtain({ state: "" }), 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div className={`curtain ${curtain.state}`} style={curtain.color ? ({ "--curtain": curtain.color } as React.CSSProperties) : undefined} aria-hidden>
        <i />
        <i />
        <i />
        <i />
        <i />
        {curtain.label && <div className="curtain-label display">{curtain.label}</div>}
      </div>
      <Cursor />
    </Ctx.Provider>
  );
}

function parallax() {
  const vh = window.innerHeight;
  document.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
    const r = el.parentElement!.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) return;
    const speed = parseFloat(el.dataset.speed || "0");
    const mid = r.top + r.height / 2 - vh / 2;
    el.style.transform = `translate3d(0, ${(-mid * speed).toFixed(1)}px, 0)`;
  });
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
    const el = ref.current!;
    let x = -100, y = -100, cx = x, cy = y, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      const l = t?.dataset.cursor ?? "";
      setLabel(l);
      el.classList.toggle("is-label", !!l);
      el.classList.toggle("is-link", !l && !!t);
    };
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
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
    <div className="cursor" ref={ref} aria-hidden>
      <div className="cursor-dot" />
      <div className="cursor-label">{label}</div>
    </div>
  );
}
