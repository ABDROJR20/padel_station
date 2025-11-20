"use client";
import React, { useEffect } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { ArrowUp, ArrowDown, CalendarDays, TrendingUp } from "lucide-react";
import { useExpenses } from "@/context/ExpensesContext";
import { useBookings } from "@/context/BookingsContext";
import Link from "next/link";

function StatCard({ title, value, hint, tint = "neutral", Icon }) {
  const tints = {
    green:
      "bg-gradient-to-br from-green-50 to-green-50/50 dark:from-green-900/20 dark:to-green-900/10 border-green-200 dark:border-green-800",
    red: "bg-gradient-to-br from-red-50 to-red-50/50 dark:from-red-900/20 dark:to-red-900/10 border-red-200 dark:border-red-800",
    blue: "bg-gradient-to-br from-blue-50 to-blue-50/50 dark:from-blue-900/20 dark:to-blue-900/10 border-blue-200 dark:border-blue-800",
    amber:
      "bg-gradient-to-br from-orange-50 to-orange-50/50 dark:from-orange-900/20 dark:to-orange-900/10 border-orange-200 dark:border-orange-800",
    purple:
      "bg-gradient-to-br from-purple-50 to-purple-50/50 dark:from-purple-900/20 dark:to-purple-900/10 border-purple-200 dark:border-purple-800",
    cyan: "bg-gradient-to-br from-cyan-50 to-cyan-50/50 dark:from-cyan-900/20 dark:to-cyan-900/10 border-cyan-200 dark:border-cyan-800",
    neutral:
      "bg-gradient-to-br from-amber-50 to-amber-50/50 dark:from-amber-900/20 dark:to-amber-900/10 border-amber-200 dark:border-amber-800",
  };

  const valueColor = {
    green: "text-green-600",
    red: "text-red-600",
    blue: "text-blue-600",
    amber: "text-orange-600",
    purple: "text-purple-600",
    cyan: "text-cyan-600",
    neutral: "text-amber-600",
  }[tint];

  const iconColor = {
    green: "text-green-500",
    red: "text-red-500",
    blue: "text-blue-500",
    amber: "text-orange-500",
    purple: "text-purple-500",
    cyan: "text-cyan-500",
    neutral: "text-amber-500",
  }[tint];

  return (
    <Card className={`p-6 ${tints[tint]} rounded-2xl`}>
      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className={`mt-2 text-3xl font-bold tracking-tight ${valueColor}`}>
            {value}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{hint}</p>
        </div>
        {Icon ? <Icon className={`h-5 w-5 ${iconColor}`} /> : null}
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { totalAmount, expenses, refetch: refetchExpenses, loading: expensesLoading } = useExpenses();
  const { totalRevenue, bookingCount, bookings, refetch: refetchBookings, loading: bookingsLoading } = useBookings();

  // Refetch data when component mounts to ensure fresh data
  useEffect(() => {
   
  
    const timer = setTimeout(() => {
      refetchExpenses();
      refetchBookings();
    }, 100); // Small delay to ensure contexts are ready

    return () => clearTimeout(timer);
  }, [refetchExpenses, refetchBookings]);

  console.log("Expenses in Dashboard:", expenses);
  console.log("Bookings in Dashboard:", bookings);
  console.log("Total Amount in Dashboard:", totalAmount);
  console.log("Total Revenue in Dashboard:", totalRevenue);
  console.log("Total Profit in Dashboard:", totalRevenue, totalAmount);

  const totalProfit = totalRevenue - totalAmount;

  const recentExpenses = [...expenses]
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
      const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
      return dateB - dateA;
    })
    .slice(0, 5);

  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();

  const startOfWeek = (() => {
    const d = new Date(now);
    const day = d.getDay();
    const diff = (day === 0 ? -6 : 1) - day;
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  })();

  const endOfWeek = (() => {
    const d = new Date(startOfWeek);
    d.setDate(d.getDate() + 6);
    d.setHours(23, 59, 59, 999);
    return d;
  })();

  const monthExpensesTotal = expenses.reduce((sum, e) => {
    const d = e.createdAt ? new Date(e.createdAt) : null;
    if (d && !isNaN(d.getTime()) && d.getMonth() === month && d.getFullYear() === year) {
      return sum + (Number(e.amount) || 0);
    }
    return sum;
  }, 0);

  const weekExpensesTotal = expenses.reduce((sum, e) => {
    const d = e.createdAt ? new Date(e.createdAt) : null;
    if (d && !isNaN(d.getTime()) && d >= startOfWeek && d <= endOfWeek) {
      return sum + (Number(e.amount) || 0);
    }
    return sum;
  }, 0);

  // Calculate daily average
  const dailyAverage = expenses.length > 0
    ? expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0) / expenses.length
    : 0;

  return (
    <AppLayout>
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
          Dashboard
        </h2>
        <p className="text-sm text-neutral-500">
          Overview of your business metrics
        </p>
      </div>

      {/* MAIN 3 CARDS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard
          title="Total Profit"
          value={`PKR ${totalProfit.toLocaleString()}`}
          hint="Revenue - Expenses"
          tint="green"
          Icon={ArrowUp}
        />

        <Link href="/app/expenses?period=all" className="block">
          <StatCard
            title="Total Expenses"
            value={`PKR ${totalAmount.toLocaleString()}`}
            hint={`${expenses.length} transactions`}
            tint="red"
            Icon={ArrowDown}
          />
        </Link>

        <StatCard
          title="Total Bookings"
          value={`${bookingCount}`}
          hint={`${bookingCount} total`}
          tint="blue"
          Icon={CalendarDays}
        />
      </div>

      {/* SECONDARY STATS */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
        <Link href="/app/expenses?period=month" className="block">
          <StatCard
            title="Month Expenses"
            value={`PKR ${monthExpensesTotal.toLocaleString()}`}
            hint={`Month Profit: PKR 0`}
            tint="amber"
            Icon={ArrowDown}
          />
        </Link>

        <Link href="/app/expenses?period=week" className="block">
          <StatCard
            title="Week Expenses"
            value={`PKR ${weekExpensesTotal.toLocaleString()}`}
            hint={`Week Profit: PKR 0`}
            tint="neutral"
            Icon={ArrowDown}
          />
        </Link>

        <StatCard
          title="Daily Average"
          value={`PKR ${dailyAverage.toFixed(0).toLocaleString()}`}
          hint="All-time average per expense"
          tint="purple"
          Icon={ArrowUp}
        />

        <StatCard
          title="Booking Revenue"
          value={`PKR ${totalRevenue.toLocaleString()}`}
          hint="Total from bookings"
          tint="cyan"
          Icon={TrendingUp}
        />
      </div>

      {/* RECENT LISTS */}
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* RECENT EXPENSES */}
        <Card className="p-6 rounded-2xl bg-white border border-neutral-200">
          <h2 className="mb-4 text-lg font-semibold">Recent Expenses</h2>

          {recentExpenses.length === 0 ? (
            <p className="py-4 text-center text-muted-foreground">
              No expenses yet.
            </p>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {recentExpenses.map((exp) => (
                <li
                  key={exp._id || exp.id}
                  className="py-3 flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-neutral-900 truncate">
                      {exp.description || exp.particulars}
                    </p>

                    <div className="mt-0.5 flex items-center gap-2 text-xs text-neutral-500">
                      <span className="inline-flex items-center rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700 border border-neutral-200">
                        {exp.category || "Other"}
                      </span>
                      <span>
                        {exp.createdAt
                          ? new Date(exp.createdAt).toLocaleDateString()
                          : exp.date
                          ? new Date(exp.date).toLocaleDateString()
                          : ""}
                      </span>
                    </div>
                  </div>

                  <div className="ml-4 shrink-0 text-right">
                    <p className="text-sm font-semibold text-red-600">
                      PKR {Number(exp.amount || 0).toLocaleString()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* RECENT BOOKINGS */}
        <Card className="p-6 rounded-2xl bg-white border border-neutral-200">
          <h2 className="mb-4 text-lg font-semibold">Recent Bookings</h2>

          {recentBookings.length === 0 ? (
            <p className="py-4 text-center text-muted-foreground">
              No bookings yet.
            </p>
          ) : (
            <ul className="divide-y divide-neutral-200">
              {recentBookings.map((b) => (
                <li
                  key={b._id}
                  className="py-3 flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-neutral-900 truncate">
                      {b.customerName} • {b.court}
                    </p>

                    <div className="mt-0.5 flex items-center gap-2 text-xs text-neutral-500">
                      <span>
                        {b.dateBooked} {b.startTime}-{b.endTime}
                      </span>

                      <span className="inline-flex items-center rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700 border border-neutral-200">
                        {b.status || "pending"}
                      </span>
                    </div>
                  </div>

                  <div className="ml-4 shrink-0 text-right">
                    <p className="text-sm font-semibold text-green-700">
                      PKR {Number(b.totalAmount || 0).toLocaleString()}
                    </p>

                    <span className="block text-xs text-neutral-500">
                      Remain: PKR {Number(b.remaining || 0).toLocaleString()}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </AppLayout>
  );
}
