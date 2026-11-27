export type Media = { src: string; poster?: string; ratio: string; alt?: string; label?: string; sound?: boolean };

export type Status = "Delivered" | "Live" | "Pilot" | "Concept" | "Staged" | "Local build";

export type Block =
  | { t: "lede"; text: string; aside?: string }
  | { t: "brief"; items: { k: string; v: string }[] }
  | { t: "film"; media: Media; title: string; caption?: string; status?: Status }
  | { t: "reels"; title?: string; caption?: string; items: Media[] }
  | { t: "gallery"; title?: string; caption?: string; layout: "masonry" | "strip" | "grid" | "pair" | "trio"; items: Media[]; dark?: boolean }
  | { t: "split"; title: string; text: string; media: Media; flip?: boolean; status?: Status }
  | { t: "statement"; text: string; by?: string }
  | { t: "steps"; title: string; items: { k: string; title: string; text: string; media?: Media; status?: Status }[] }
  | { t: "route"; title: string; caption?: string; stops: { name: string; note: string; day?: string }[] }
  | { t: "days"; title: string; days: { day: string; title: string; text: string }[]; media?: Media }
  | { t: "table"; title: string; caption?: string; head: string[]; rows: string[][] }
  | { t: "sites"; items: Site[] }
  | { t: "rtl"; title: string; lines: { ar: string; en: string }[] }
  | { t: "palette"; title: string; colors: { name: string; hex: string; use: string }[]; type?: { name: string; sample: string; family: string; rtl?: boolean }[] }
  | { t: "keyframes"; title: string; caption?: string; items: Media[]; result?: Media }
  | { t: "note"; text: string }
  | { t: "links"; items: { label: string; href: string; note?: string }[] };

export type Site = {
  name: string;
  url?: string;
  status: Status;
  stack: string;
  summary: string;
  points: string[];
  desktop: string;
  mobile?: string;
  full?: string;
  extra?: string[];
};

export type Project = {
  slug: string;
  no: string;
  title: string;
  /** Short display title for big type */
  short: string;
  client: string;
  year: string;
  category: Category;
  disciplines: string[];
  status: Status;
  accent: string;
  /** Tint used for case-study canvases (very dark, hue of the project) */
  tint: string;
  tagline: string;
  cover: Media;
  /** Smaller second image for index hover */
  thumb: string;
  url?: string;
  parent?: string;
  /** Added in the latest update — shows a "New" tag */
  latest?: boolean;
  hidden?: boolean;
  blocks: Block[];
};

export type Category = "Campaigns" | "Film" | "Arabic" | "Strategy" | "AI production" | "Craft & brand" | "Web & systems" | "Publishing";
