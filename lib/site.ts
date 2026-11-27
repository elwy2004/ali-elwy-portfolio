/**
 * Identity + contact. Everything public-facing about the person lives here,
 * so renaming the practice or swapping contact details is a one-file change.
 */
export const site = {
  name: "Ali Elwy",
  /** Optional studio / practice name. Leave empty to show the personal name only. */
  studio: "",
  role: "Creative direction, campaigns & digital systems",
  base: "Cairo, Egypt",
  coords: "30.04° N — 31.24° E",
  timezone: "Africa/Cairo",
  url: "https://ali-elwy-portfolio.vercel.app",
  description:
    "Portfolio of Ali Elwy — creative direction, travel advertising, cinematic video, Arabic campaigns, AI-assisted production and the websites and systems behind them. Based in Cairo.",
  whatsapp: "201121995229",
  whatsappDisplay: "+20 112 199 5229",
  /** Left empty on purpose: add a public inbox here when there is one. */
  email: "",
  links: [
    { label: "GitHub", href: "https://github.com/elwy2004" },
    { label: "WhatsApp", href: "https://wa.me/201121995229" },
  ],
  disciplines: [
    "Creative direction",
    "Travel advertising",
    "Cinematic video",
    "Arabic campaigns",
    "Meta advertising",
    "AI-assisted production",
    "Brand systems",
    "Web development",
    "CRM & automation",
  ],
};

export const waLink = (msg = "Hi Ali, I saw your portfolio and would like to talk about a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
