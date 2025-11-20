"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";
import {
  BarChart3,
  BarChart,
  CalendarCheck2,
  Package,
  Users,
  Plus,
  TrendingUp,
  CreditCard,
  IdCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AppLayout({ children }) {
  const [mobileShown, setMobileShown] = useState(false);
  const [mobileSlideIn, setMobileSlideIn] = useState(false);
  const pathname = usePathname();

  function openMobile() {
    setMobileShown(true);
    setTimeout(() => setMobileSlideIn(true), 0);
  }
  function closeMobile() {
    setMobileSlideIn(false);
    setTimeout(() => setMobileShown(false), 300);
  }

  const sections = [
    {
      title: "MAIN",
      items: [
        { to: "/home", label: "Home", icon: BarChart3 },
        { to: "/bookings", label: "Bookings", icon: CalendarCheck2 },
        { to: "/stock", label: "Stock", icon: Package },
        { to: "/owners", label: "Owners", icon: TrendingUp },
      ],
    },
    {
      title: "ADD NEW",
      items: [
        { to: "/app/add/expense", label: "Expense", icon: Plus },
        { to: "/app/add/booking", label: "Booking", icon: Plus },
        { to: "/app/add/stock-item", label: "Stock Item", icon: Plus },
      ],
    },
    {
      title: "OTHER",
      items: [
        { to: "/app/expenses", label: "Expenses", icon: BarChart3 },
        { to: "/app/summary", label: "Summary", icon: BarChart },
        { to: "/app/billing", label: "Billing", icon: CreditCard },
        { to: "/app/users", label: "Users", icon: Users },
        { to: "/app/memberships", label: "Memberships", icon: IdCard },
      ],
    },
  ];

  function MobileLink({ to, label, icon: Icon, end = false }) {
    const isActive = end ? pathname === to : pathname.startsWith(to);
    return (
      <Link
        href={to}
        className={cn(
          "flex items-center gap-3 rounded-md px-3 py-2 text-sm text-[oklch(0.145_0_0)] hover:bg-neutral-100",
          isActive && "bg-neutral-900 text-white hover:bg-neutral-900"
        )}
        onClick={() => closeMobile()}
      >
        <Icon className="h-4 w-4" />
        <span className="leading-none">{label}</span>
      </Link>
    );
  }

  return (
    <AuthGuard>
      <div className="flex min-h-dvh bg-neutral-50 text-neutral-900">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar onMenuToggle={openMobile} />

          {mobileShown ? (
            <div className="md:hidden">
              <div
                className={`fixed inset-0 z-40 transition-opacity duration-300 ${
                  mobileSlideIn
                    ? "bg-black/40 opacity-100"
                    : "bg-black/40 opacity-0"
                }`}
                onClick={closeMobile}
              />
              <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-neutral-100 border-r border-neutral-200 p-4 transform transition-transform duration-300 ${
                  mobileSlideIn ? "translate-x-0" : "-translate-x-full"
                }`}
              >
                <div className="mb-2">
                  <h2 className="text-2xl font-bold text-[oklch(0.205_0_0)]">
                    Padel Station
                  </h2>
                  <p className="text-xs text-neutral-500">Admin</p>
                </div>
                <div className="space-y-6 overflow-y-auto">
                  {sections.map((section) => (
                    <div key={section.title}>
                      <p className="px-3 pb-2 text-xs font-medium tracking-wide text-neutral-500">
                        {section.title}
                      </p>
                      <nav className="space-y-1">
                        {section.items.map((item) => {
                          const isHome = item.to === "/home";
                          return (
                            <MobileLink
                              key={item.label}
                              {...item}
                              end={isHome}
                            />
                          );
                        })}
                      </nav>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          ) : null}

          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
