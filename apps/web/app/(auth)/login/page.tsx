"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Wallet } from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";

const inputClass =
  "w-full rounded-[10px] border border-[var(--fw-line)] bg-transparent px-3 py-[10px] text-[14px] outline-none focus:border-[var(--fw-accent)]";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    login(trimmed); // the password is NOT stored or checked (prototype)
    router.push("/dashboard");
  }

  return (
    <div className="w-full max-w-[380px] rounded-[20px_4px_20px_4px] border border-[var(--fw-line)] bg-[var(--fw-surface)] p-7">
      <div className="mb-6 flex items-center gap-[11px]">
        <div className="grid h-[38px] w-[38px] place-items-center rounded-[14px_4px_14px_4px] bg-[var(--fw-accent)] text-[var(--fw-on-accent)]">
          <Wallet size={21} aria-hidden="true" />
        </div>
        <b className="text-[20px] font-extrabold">FinWise</b>
      </div>

      <h1 className="text-[18px] font-bold">Log in</h1>
      <p className="mb-5 mt-1 text-[12px] text-[var(--fw-muted)]">
        Prototype login. No real account is checked yet.
      </p>

      <form onSubmit={onSubmit} className="grid gap-3" noValidate>
        <label className="grid gap-1 text-[12px] font-semibold">
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </label>
        <label className="grid gap-1 text-[12px] font-semibold">
          Password
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </label>

        {error && (
          <p role="alert" className="text-[12px] text-[#c0392b]">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-1 rounded-[10px] bg-[var(--fw-accent)] px-4 py-[10px] text-[14px] font-semibold text-[var(--fw-on-accent)]"
        >
          Log in
        </button>
      </form>
    </div>
  );
}