import type { Metadata, Viewport } from "next";
import { Amiri, Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono, Tajawal } from "next/font/google";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { site } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--f-display", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--f-mono", display: "swap" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["700"], variable: "--f-amiri", display: "swap", preload: false });
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["500", "800"], variable: "--f-tajawal", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  authors: [{ name: site.name }],
};

export const viewport: Viewport = {
  themeColor: "#0c0b09",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${mono.variable} ${amiri.variable} ${tajawal.variable}`}>
      <body>
        <Motion>
          <Header />
          <main>{children}</main>
        </Motion>
      </body>
    </html>
  );
}
