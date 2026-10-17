// One colour set per Subject. A new Subject without an entry gets a stable fallback.
const THEMES = {
  os:   { bg: "#7c5cf0", fg: "#ffffff", soft: "#ddd5fa" },
  dbms: { bg: "#fdc85a", fg: "#1b1b1f", soft: "#fdebb8" },
  cn:   { bg: "#2b2b2e", fg: "#ffffff", soft: "#dcdcdf" },
  oop:  { bg: "#c6dd7b", fg: "#1b1b1f", soft: "#e8f1c3" },
};
const FALLBACK = Object.values(THEMES);

export const bookmarkTheme = THEMES.dbms;
export function themeFor(slug = "") {
  if (THEMES[slug]) return THEMES[slug];
  let h = 0;
  for (const c of slug) h = (h * 31 + c.charCodeAt(0)) % FALLBACK.length;
  return FALLBACK[h];
}
export const themeVars = (t) => ({ "--accent": t.bg, "--on": t.fg, "--soft": t.soft });
