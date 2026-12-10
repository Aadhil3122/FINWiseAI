"use client";

import { useEffect, useState, type ReactNode } from "react";
import ChatPanel from "@/components/chat/ChatPanel";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false); // mobile sidebar drawer
  const [chatOpen, setChatOpen] = useState(false); // AI assistant panel

  // Escape closes the drawer / chat panel.
  useEffect(() => {
    if (!drawerOpen && !chatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        setChatOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, chatOpen]);

  return (
    <div className="min-h-screen bg-[var(--fw-bg)] text-[var(--fw-ink)]">
      {/* Dark overlay behind the mobile drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-[50] bg-[rgba(22,38,35,0.45)] min-[851px]:hidden"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar open={drawerOpen} onNavigate={() => setDrawerOpen(false)} />

      {/* Everything to the right of the sidebar */}
      <div className="min-h-screen min-[851px]:ml-[250px]">
        <Topbar
          drawerOpen={drawerOpen}
          onToggleDrawer={() => setDrawerOpen((v) => !v)}
          chatOpen={chatOpen}
          onToggleChat={() => setChatOpen((v) => !v)}
        />
        <main
          className={`p-6 transition-[margin] duration-200 min-[851px]:px-[37px] min-[851px]:py-7 ${
            chatOpen ? "min-[851px]:mr-[380px]" : ""
          }`}
        >
          {children}
        </main>
      </div>

      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
}