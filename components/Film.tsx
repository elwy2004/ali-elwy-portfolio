"use client";

import { useRef, useState } from "react";
import type { Media } from "@/lib/types";
import LazyVideo from "./LazyVideo";

/** Silent preview loop; one click restarts it with sound and native controls. */
export function Film({ m, title }: { m: Media; title: string }) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  return (
    <div className={`film media ${on ? "is-playing" : ""}`} style={{ aspectRatio: m.ratio }}>
      {on ? (
        <video ref={ref} src={m.src} poster={m.poster} controls autoPlay playsInline />
      ) : (
        <>
          <LazyVideo src={m.src} poster={m.poster} />
          <button className="film-play" onClick={() => setOn(true)} data-cursor="Play" aria-label={`Play ${title} with sound`}>
            <span>
              Play
              <br />
              with sound
            </span>
          </button>
        </>
      )}
    </div>
  );
}

/** Vertical frame; video items with sound get an unmute toggle. */
export function ReelItem({ m }: { m: Media }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const isVid = m.src.endsWith(".mp4");
  return (
    <div className="phone">
      <div className="media" style={{ aspectRatio: m.ratio }}>
        {isVid ? (
          sound ? (
            <video ref={ref} src={m.src} poster={m.poster} autoPlay loop playsInline controls />
          ) : (
            <LazyVideo src={m.src} poster={m.poster} />
          )
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={m.src} alt={m.alt ?? m.label ?? ""} loading="lazy" />
        )}
        {isVid && m.sound && !sound && (
          <button className="sound-btn" onClick={() => setSound(true)}>
            ♪ Sound on
          </button>
        )}
      </div>
    </div>
  );
}
