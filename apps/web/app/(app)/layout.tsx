import "../fw-theme.css";
import AuthProvider from "@/components/auth/AuthProvider";
import AppShell from "@/components/layout/AppShell";
import ThemeSync from "@/components/layout/ThemeSync";

// Every page inside the (app) folder is rendered inside this layout,
// so the sidebar and topbar are written once and shared by all pages.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <ThemeSync />
      <AppShell>{children}</AppShell>
    </AuthProvider>
  );
}