"use client";

import { useEffect } from "react";
import { useHydrated } from "@/lib/use-local-storage";
import { useTheme } from "@/lib/use-theme";

// Renders nothing. Copies the current theme onto <html data-theme="light|dark">
// so the CSS variables in fw-theme.css switch. Used by the app and login layouts.
export default function ThemeSync() {
  const { theme } = useTheme();
  const hydrated = useHydrated();

  useEffect(() => {
    if (!hydrated) return; // wait for the real (client) value
    document.documentElement.dataset.theme = theme;
  }, [theme, hydrated]);

  return null;
}