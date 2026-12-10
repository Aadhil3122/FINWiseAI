"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useHydrated, useLocalStorageValue } from "@/lib/use-local-storage";

// PROTOTYPE AUTH ONLY.
// The "logged in" user is kept in this browser's localStorage. Nothing is
// verified and passwords are never stored. This is NOT secure. Later this
// file will be replaced by real authentication (server-side sessions) while
// keeping the same useAuth() shape: { user, hydrated, login, logout }.

export type User = { name: string; email: string };

type AuthContextValue = {
  user: User | null;
  hydrated: boolean;
  login: (email: string) => void;
  logout: () => void;
};

const STORAGE_KEY = "finwise.prototype-user";
const AuthContext = createContext<AuthContextValue | null>(null);

function parseUser(raw: string | null): User | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.name === "string" && typeof parsed?.email === "string") {
      return { name: parsed.name, email: parsed.email };
    }
  } catch {
    // corrupted value -> treat as logged out
  }
  return null;
}

function nameFromEmail(email: string) {
  const local = email.split("@")[0] || "User";
  return local.charAt(0).toUpperCase() + local.slice(1);
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const [raw, setRaw] = useLocalStorageValue(STORAGE_KEY);
  const user = useMemo(() => parseUser(raw), [raw]);

  const login = useCallback(
    (email: string) => {
      const next: User = { name: nameFromEmail(email), email };
      setRaw(JSON.stringify(next));
    },
    [setRaw],
  );

  const logout = useCallback(() => setRaw(null), [setRaw]);

  const value = useMemo(
    () => ({ user, hydrated, login, logout }),
    [user, hydrated, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}