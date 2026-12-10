import {
  ArrowLeftRight,
  ChartNoAxesCombined,
  CreditCard,
  FileUp,
  GitCompareArrows,
  Landmark,
  LayoutDashboard,
  PiggyBank,
  Receipt,
  Repeat2,
  Settings,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

// Main sidebar menu. Same order and labels as the HTML prototype.
export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Bank accounts", href: "/accounts", icon: Landmark },
  { label: "Cards", href: "/cards", icon: CreditCard },
  { label: "Statements", href: "/statements", icon: FileUp },
  { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
  { label: "Reconciliation", href: "/reconciliation", icon: GitCompareArrows },
  { label: "Budgets", href: "/budgets", icon: PiggyBank },
  { label: "Subscriptions", href: "/subscriptions", icon: Repeat2 },
  { label: "Family expenses", href: "/family", icon: Users },
  { label: "Receipts", href: "/receipts", icon: Receipt },
  { label: "AI insights", href: "/insights", icon: Sparkles, badge: "NEW" },
  { label: "Reports", href: "/reports", icon: ChartNoAxesCombined },
];

// Shown at the bottom of the sidebar, separate from the main menu.
export const SETTINGS_ITEM: NavItem = {
  label: "Settings",
  href: "/settings",
  icon: Settings,
};