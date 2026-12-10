"use client";

import { usePathname } from "next/navigation";
import { Bot, Menu } from "lucide-react";
import { NAV_ITEMS, SETTINGS_ITEM } from "./nav-items";
import SearchBox from "./SearchBox";
import ThemeToggle from "./ThemeToggle";
import AuthMenu from "./AuthMenu";

type TopbarProps = {
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  chatOpen: boolean;
  onToggleChat: () => void;
};

export default function Topbar({ drawerOpen, onToggleDrawer, chatOpen, onToggleChat }: TopbarProps) {
  const pathname = usePathname();
  const current = [...NAV_ITEMS, SETTINGS_ITEM].find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  return (
    <header className="sticky top-0 z-40 flex h-[60px] items-center gap-3 border-b border-[var(--fw-line)] bg-[var(--fw-surface)] px-4 min-[851px]:h-[72px] min-[851px]:px-[37px]">
      {/* Mobile menu button (opens the sidebar drawer) */}
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={drawerOpen}
        onClick={onToggleDrawer}
        className="text-[var(--fw-accent)] min-[851px]:hidden"
      >
        <Menu />
      </button>

      {/* Breadcrumb */}
      <div className="hidden flex-1 text-[12px] text-[var(--fw-muted)] sm:block">
        Workspace <span className="px-[9px] opacity-50">/</span>
        <b className="text-[var(--fw-accent)]">{current?.label ?? "Page"}</b>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:flex-none sm:gap-3">
        {/* Hidden while the AI chat is open (the chat has its own input) */}
        {!chatOpen && <SearchBox />}
        <ThemeToggle />
        <button
          type="button"
          onClick={onToggleChat}
          aria-label="Open AI assistant"
          aria-pressed={chatOpen}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-[10px] transition-colors hover:bg-[var(--fw-soft)] ${
            chatOpen ? "bg-[var(--fw-soft)] text-[var(--fw-accent)]" : "text-[var(--fw-muted)]"
          }`}
        >
          <Bot size={19} aria-hidden="true" />
        </button>
        <AuthMenu />
      </div>
    </header>
  );
}