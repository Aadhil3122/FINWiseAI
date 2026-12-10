"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

// Pressing Enter opens /transactions?q=... The transactions page will read "q" later.
export default function SearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/transactions?q=${encodeURIComponent(q)}` : "/transactions");
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className="flex h-[38px] min-w-0 max-w-[240px] flex-1 items-center gap-2 rounded-[10px] border border-[var(--fw-line)] px-[11px] text-[var(--fw-muted)] focus-within:border-[var(--fw-accent)]"
    >
      <Search size={16} aria-hidden="true" className="shrink-0" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search transactions"
        placeholder="Search transactions..."
        className="w-full min-w-0 bg-transparent text-[13px] text-[var(--fw-ink)] outline-none placeholder:text-[var(--fw-muted)]"
      />
    </form>
  );
}