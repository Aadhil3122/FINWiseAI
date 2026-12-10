
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  MoreHorizontal,
  Sparkles,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

import {
  NAV_ITEMS,
  SETTINGS_ITEM,
  type NavItem,
} from "./nav-items";

type SidebarProps = {
  open: boolean;
  onNavigate: () => void;
};

// Navigation styles
const itemBase =
  "flex w-full items-center gap-3 rounded-l-xl rounded-r-[4px] px-[11px] py-[9px] text-left text-[12.5px] font-semibold transition-all duration-200";

const itemIdle =
  "text-[#C0D9D9] hover:bg-[#347071] hover:text-white";

const itemActive =
  "bg-[#102D2D] text-white";

function NavLink({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const isActive =
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`);

  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={`${itemBase} ${
        isActive ? itemActive : itemIdle
      }`}
    >
      <Icon size={18} aria-hidden="true" />

      <span className="flex-1">{item.label}</span>

      {item.badge && (
        <span className="rounded-[5px] bg-[#DCECE9] px-1.5 py-1 text-[9px] font-bold text-[#285456]">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar({
  open,
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Sidebar"
      className={`
        fixed inset-y-0 left-0 z-[60]
        flex w-[250px] flex-col
        overflow-y-auto
        bg-[#285456]
        px-[17px] pb-[17px] pt-[25px]
        text-[#F4F8F6]
        transition-transform duration-200
        min-[851px]:translate-x-0
        ${
          open
            ? "translate-x-0 shadow-[10px_0_40px_rgba(22,38,35,0.3)]"
            : "-translate-x-full"
        }
      `}
    >
      {/* Brand */}
      <div className="flex items-center gap-[11px] px-[10px] pb-7">
        <div className="grid h-[38px] w-[38px] place-items-center rounded-[14px_4px_14px_4px] bg-[#F4F8F6] text-[#285456]">
          <Wallet size={21} aria-hidden="true" />
        </div>

        <div>
          <b className="block text-[20px] font-extrabold leading-tight text-white">
            FinWise
          </b>

          <span className="mt-px block text-[10px] tracking-[2px] text-[#B5D0D0]">
            AI FINANCE
          </span>
        </div>
      </div>

      {/* Workspace */}
      <div className="mb-[27px] flex items-center gap-[10px] rounded-xl bg-[#102D2D] p-[11px]">
        <div className="grid h-[31px] w-[31px] place-items-center rounded-[10px] bg-[#F4F8F6] font-bold text-[#285456]">
          R
        </div>

        <div className="flex-1">
          <b className="block text-[13px] text-white">
            Personal space
          </b>

          <small className="mt-[3px] block text-[11px] text-[#B5D0D0]">
            Private workspace
          </small>
        </div>

        <ChevronDown
          size={16}
          className="text-[#C0D9D9]"
          aria-hidden="true"
        />
      </div>

      {/* Main menu */}
      <div className="px-3 pb-[10px] text-[10px] font-bold tracking-[1.7px] text-[#91B8B9]">
        WORKSPACE
      </div>

      <nav aria-label="Main" className="grid gap-[3px]">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      {/* Bottom area */}
      <div className="mt-auto pt-6">

        {/* Insights card */}
        <div className="mx-[3px] mb-[15px] rounded-[16px_4px_16px_4px] border border-[#477071] bg-[#347071]/40 p-[14px]">

          <div className="mb-[10px] grid h-[29px] w-[29px] place-items-center rounded-[9px] bg-[#F4F8F6] text-[#285456]">
            <Sparkles size={17} aria-hidden="true" />
          </div>

          <b className="text-[13px] text-white">
            Make smarter moves
          </b>

          <p className="my-[6px] mb-[10px] text-[12px] leading-[1.55] text-[#C0D9D9]">
            Explore your spending, budgets and subscription value.
          </p>

          <Link
            href="/insights"
            onClick={onNavigate}
            className="flex items-center gap-[5px] text-[12px] font-bold text-white transition-colors hover:text-[#B5D0D0]"
          >
            Explore insights
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Settings */}
        <NavLink
          item={SETTINGS_ITEM}
          pathname={pathname}
          onNavigate={onNavigate}
        />

        {/* User profile */}
        <div className="mt-[10px] flex items-center gap-[9px] border-t border-[#477071] px-[6px] pt-[15px]">

          <div className="grid h-[31px] w-[31px] place-items-center rounded-full bg-[#F4F8F6] font-bold text-[#285456]">
            R
          </div>

          <div className="flex-1">
            {/* Replace with authenticated user later */}
            <b className="block text-[13px] text-white">
              Rashlan
            </b>

            <small className="mt-[3px] block text-[11px] text-[#B5D0D0]">
              Personal account
            </small>
          </div>

          <MoreHorizontal
            size={18}
            className="text-[#C0D9D9]"
            aria-hidden="true"
          />
        </div>
      </div>
    </aside>
  );
}
