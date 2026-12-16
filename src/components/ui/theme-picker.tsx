"use client";

import { useEffect, useRef } from "react";
import { Check, Moon, Palette, Sun } from "lucide-react";
import { findTheme, siteThemes } from "@/config/themes";
import { useTheme } from "./theme-provider";

export function ThemeModeSwitch() {
  const { theme, toggleMode } = useTheme();
  const dark = findTheme(theme).mode === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={label}
      title={label}
      className="theme-picker-trigger inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold"
    >
      {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
      <span className="hidden sm:inline">{dark ? "Light" : "Dark"}</span>
    </button>
  );
}

export function ThemePicker() {
  const { theme, selectTheme } = useTheme();
  const picker = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      const details = picker.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  function closeAndFocus() {
    if (picker.current) picker.current.open = false;
    trigger.current?.focus();
  }

  return (
    <details
      ref={picker}
      className="theme-picker relative shrink-0"
      onKeyDown={(event) => {
        if (event.key === "Escape" && picker.current?.open) {
          event.preventDefault();
          closeAndFocus();
        }
      }}
    >
      <summary
        ref={trigger}
        aria-label={`Themes. Current theme: ${findTheme(theme).name}`}
        className="theme-picker-trigger flex h-9 cursor-pointer select-none items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold"
      >
        <Palette className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Themes</span>
      </summary>

      <div className="theme-picker-panel fixed right-4 top-16 z-10 max-h-[calc(100dvh-5.5rem)] w-60 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-2xl border p-2 shadow-xl sm:absolute sm:right-0 sm:top-full sm:mt-2 sm:w-64">
        {(["dark", "light"] as const).map((mode) => (
          <fieldset key={mode} className="my-1 min-w-0">
            <legend className="theme-picker-legend px-2 py-1 text-xs font-semibold">
              {mode === "dark" ? "Dark themes" : "Light themes"}
            </legend>
            {siteThemes.filter((option) => option.mode === mode).map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={theme === option.id}
                onClick={() => {
                  selectTheme(option.id);
                  closeAndFocus();
                }}
                className="theme-picker-option flex min-h-10 w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm"
              >
                <span className="theme-swatch" data-theme-preview={option.id} aria-hidden="true" />
                <span className="flex-1">{option.name}</span>
                {theme === option.id && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              </button>
            ))}
          </fieldset>
        ))}
      </div>
    </details>
  );
}
