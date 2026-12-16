"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { defaultTheme, findTheme, themeStorageKey, type ThemeId } from "@/config/themes";

const ThemeContext = createContext<{ theme: ThemeId; selectTheme: (id: ThemeId) => void }>({
  theme: defaultTheme,
  selectTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>(defaultTheme);

  useEffect(() => {
    setTheme(findTheme(document.documentElement.dataset.theme).id);
  }, []);

  const selectTheme = (id: ThemeId) => {
    const next = findTheme(id);
    const root = document.documentElement;
    root.dataset.theme = next.id;
    root.classList.toggle("dark", next.mode === "dark");
    setTheme(next.id);

    try {
      window.localStorage.setItem(themeStorageKey, next.id);
    } catch {
      // The selected theme still works when browser storage is unavailable.
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, selectTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
