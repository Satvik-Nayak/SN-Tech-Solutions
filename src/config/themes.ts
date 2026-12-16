export const themeStorageKey = "sntech-theme";
export const defaultTheme = "dark";

export const siteThemes = [
  { id: "dark", name: "Midnight Blue", mode: "dark" },
  { id: "deep-teal", name: "Deep Teal", mode: "dark" },
  { id: "violet-dusk", name: "Violet Dusk", mode: "dark" },
  { id: "light", name: "Cloud Blue", mode: "light" },
  { id: "mint", name: "Fresh Mint", mode: "light" },
  { id: "warm-sand", name: "Warm Sand", mode: "light" },
] as const;

export type SiteTheme = (typeof siteThemes)[number];
export type ThemeId = SiteTheme["id"];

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
