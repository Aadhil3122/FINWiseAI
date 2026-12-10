import "../fw-theme.css";
import AuthProvider from "@/components/auth/AuthProvider";
import ThemeSync from "@/components/layout/ThemeSync";

// Layout for login (and later register / forgot-password). No sidebar or topbar here.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ThemeSync />
      <div className="grid min-h-screen place-items-center bg-[var(--fw-bg)] p-4 text-[var(--fw-ink)]">
        {children}
      </div>
    </AuthProvider>
  );
}