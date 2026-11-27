"use client";

import { useEffect, useRef } from "react";

/**
 * Muted, looping, inline video that only loads when it nears the viewport
 * and pauses when it leaves. The poster is always visible first.
 */
export default function LazyVideo({
  src,
  poster,
  className,
  eager = false,
}: {
  src: string;
  poster?: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    const start = () => {
      if (!v.src) v.src = src;
      v.play().catch(() => {});
    };
    if (eager || typeof IntersectionObserver === "undefined") {
      start();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) start();
        else if (v.src) v.pause();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, eager]);

  return <video ref={ref} className={className} poster={poster} muted loop playsInline preload="none" aria-hidden />;
}
