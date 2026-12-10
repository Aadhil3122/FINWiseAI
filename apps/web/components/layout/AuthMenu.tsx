"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, Settings } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";

export default function AuthMenu() {
  const router = useRouter();
  const { user, hydrated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Reserve the space until we know if the user is logged in (no flicker).
  if (!hydrated) return <div className="h-[38px] w-[84px]" aria-hidden="true" />;

  if (!user) {
    return (
      <Link
        href="/login"
        className="rounded-[10px] bg-[var(--fw-accent)] px-4 py-2 text-[13px] font-semibold text-[var(--fw-on-accent)]"
      >
        Log in
      </Link>
    );
  }

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-[10px] p-1 pr-2 hover:bg-[var(--fw-soft)]"
      >
        <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[var(--fw-accent)] text-[13px] font-bold text-[var(--fw-on-accent)]">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <span className="hidden text-[13px] font-semibold sm:inline">{user.name}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+8px)] w-[230px] rounded-[14px_4px_14px_4px] border border-[var(--fw-line)] bg-[var(--fw-surface)] p-3 text-[13px] shadow-[0_10px_30px_rgba(22,38,35,0.15)]"
        >
          <b className="block">{user.name}</b>
          <p className="mb-2 mt-1 truncate text-[12px] text-[var(--fw-muted)]">{user.email}</p>
          <Link
            href="/settings"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-[var(--fw-soft)]"
          >
            <Settings size={15} aria-hidden="true" /> Account settings
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              logout();
              setOpen(false);
              router.push("/login");
            }}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left hover:bg-[var(--fw-soft)]"
          >
            <LogOut size={15} aria-hidden="true" /> Log out
          </button>
        </div>
      )}
    </div>
  );
}