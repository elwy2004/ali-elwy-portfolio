"use client";

import Link from "next/link";
import { useGo } from "./Motion";

type Props = React.ComponentProps<typeof Link> & { href: string; color?: string; label?: string };

/** Internal link that plays the curtain transition (falls back to a normal link for new-tab clicks). */
export default function TLink({ href, color, label, onClick, ...rest }: Props) {
  const go = useGo();
  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        go(href, { color, label });
      }}
      {...rest}
    />
  );
}
