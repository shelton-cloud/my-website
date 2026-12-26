"use client";

import React, { useSyncExternalStore } from "react";

type ThemeMode = "system" | "light" | "dark";

const STORAGE_KEY = "theme";
const THEME_EVENT = "bryan-theme-change";

const options: { id: ThemeMode; label: string; title: string }[] = [
  { id: "light", label: "Light", title: "Light theme" },
  { id: "system", label: "Auto", title: "Match system theme" },
  { id: "dark", label: "Dark", title: "Dark theme" },
];

function applyTheme(mode: ThemeMode) {
  document.documentElement.dataset.theme = mode;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getClientSnapshot(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark" || saved === "system") {
      return saved;
    }
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  return "system";
}

function getServerSnapshot(): ThemeMode | null {
  return null;
}

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === "light") {
    return (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    );
  }
  if (mode === "dark") {
    return (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    );
  }
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}

export function ThemeToggle() {
  const mode = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const handleSelect = (next: ThemeMode) => {
    applyTheme(next);
    try {
      if (next === "system") {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center border border-rule-strong bg-paper-elevated p-0.5"
    >
      {options.map((opt) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleSelect(opt.id)}
            aria-pressed={active}
            aria-label={opt.title}
            title={opt.title}
            className={`inline-flex items-center gap-1 px-2 py-1 min-h-[30px] font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors cursor-pointer ${
              active
                ? "bg-ink text-paper font-semibold"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <ThemeIcon mode={opt.id} />
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
