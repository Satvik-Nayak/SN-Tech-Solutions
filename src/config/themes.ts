export const themeStorageKey = "sntech-theme";
export const defaultTheme = "dark";

export const siteThemes = [
  { id: "dark", name: "Black, Blue & Green", mode: "dark" },
  { id: "deep-teal", name: "Deep Teal", mode: "dark" },
  { id: "violet-dusk", name: "Violet Dusk", mode: "dark" },
  { id: "graphite-amber", name: "Graphite Amber", mode: "dark" },
  { id: "forest-night", name: "Olive & Lime", mode: "dark" },
  { id: "light", name: "Warm Paper", mode: "light" },
  { id: "mint", name: "Fresh Mint", mode: "light" },
  { id: "warm-sand", name: "Warm Sand", mode: "light" },
  { id: "lavender-mist", name: "Lavender Mist", mode: "light" },
  { id: "rose-dawn", name: "Rose Dawn", mode: "light" },
] as const;

export type SiteTheme = (typeof siteThemes)[number];
export type ThemeId = SiteTheme["id"];
export type ThemeMode = SiteTheme["mode"];

export const defaultThemesByMode: Record<ThemeMode, ThemeId> = {
  dark: defaultTheme,
  light: "light",
};

export function findTheme(id: string | null | undefined): SiteTheme {
  return siteThemes.find((theme) => theme.id === id) ?? siteThemes[0];
}

// Apply the saved palette before paint so refreshes do not flash the default.
export const themeBootstrap = `(() => {
  try {
    const themes = ${JSON.stringify(siteThemes.map(({ id, mode }) => ({ id, mode })))};
    const saved = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    const theme = themes.find(({ id }) => id === saved) || themes[0];
    const root = document.documentElement;
    root.dataset.theme = theme.id;
    root.classList.toggle('dark', theme.mode === 'dark');
  } catch {}
})();`;
