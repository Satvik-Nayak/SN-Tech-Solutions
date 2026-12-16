"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  defaultTheme,
  defaultThemesByMode,
  findTheme,
  themeStorageKey,
  type ThemeId,
  type ThemeMode,
} from "@/config/themes";

const ThemeContext = createContext<{
  theme: ThemeId;
  selectTheme: (id: ThemeId) => void;
  toggleMode: () => void;
}>({
  theme: defaultTheme,
  selectTheme: () => {},
  toggleMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>(defaultTheme);
  const remembered = useRef({ ...defaultThemesByMode });

  useEffect(() => {
    try {
      for (const mode of ["dark", "light"] as const) {
        const saved = findTheme(window.localStorage.getItem(`${themeStorageKey}-${mode}`));
        if (saved.mode === mode) remembered.current[mode] = saved.id;
      }
    } catch {
      // Use the default palettes when saved preferences are unavailable.
    }

    const active = findTheme(document.documentElement.dataset.theme);
    remembered.current[active.mode] = active.id;
    setTheme(active.id);
  }, []);

  const selectTheme = (id: ThemeId) => {
    const next = findTheme(id);
    const root = document.documentElement;
    root.dataset.theme = next.id;
    root.classList.toggle("dark", next.mode === "dark");
    remembered.current[next.mode] = next.id;
    setTheme(next.id);

    try {
      window.localStorage.setItem(themeStorageKey, next.id);
      for (const mode of ["dark", "light"] as const) {
        window.localStorage.setItem(`${themeStorageKey}-${mode}`, remembered.current[mode]);
      }
    } catch {
      // The selected theme still works when browser storage is unavailable.
    }
  };

  const toggleMode = () => {
    const active = findTheme(document.documentElement.dataset.theme);
    remembered.current[active.mode] = active.id;
    const target: ThemeMode = active.mode === "dark" ? "light" : "dark";
    selectTheme(remembered.current[target]);
  };

  return (
    <ThemeContext.Provider value={{ theme, selectTheme, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
