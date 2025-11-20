"use client";
import React, { useEffect, useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

function ExpenseList({ expenses, period, onDelete }) {
  const filteredExpenses = useMemo(() => {
    if (!Array.isArray(expenses)) return [];
    const now = new Date();
    const filterDate = new Date(now);

    if (period === "week") {

      // Calculate start of week (Monday)
      const dayOfWeek = now.getDay();
      const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // If Sunday, go back 6 days, else go to Monday
      filterDate.setDate(now.getDate() + diff);
      filterDate.setHours(0, 0, 0, 0);
    } else if (period === "month") {
      // Start of current month
      filterDate.setDate(1);
      filterDate.setHours(0, 0, 0, 0);
    }

    if (period === "all") return expenses;
    
    return expenses.filter((exp) => {
      const expenseDate = exp.createdAt ? new Date(exp.createdAt) : (exp.date ? new Date(exp.date) : null);
      if (!expenseDate || isNaN(expenseDate.getTime())) return false;
      return expenseDate >= filterDate;
    });
  }, [expenses, period]);

  const groupedByCategory = useMemo(() => {
    const groups = {};
    for (const exp of filteredExpenses) {
      const cat = exp.category || "Other";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(exp);
    }
    return groups;
  }, [filteredExpenses]);

  const totalAmount = filteredExpenses.reduce(
    (sum, exp) => sum + (Number(exp.amount) || 0),
    0
  );

  return (
    <div className="space-y-4">
      <Card className="p-6 rounded-2xl bg-red-50 border border-red-200">
        <p className="text-sm text-red-700">
          Total Expenses ({filteredExpenses.length})
        </p>
        <p className="mt-1 text-3xl font-bold text-red-700">
          PKR {totalAmount.toLocaleString()}
        </p>
      </Card>

      {Object.entries(groupedByCategory).map(([category, categoryExpenses]) => (
        <div key={category}>
          <h3 className="text-lg font-semibold mb-3 text-primary">
            {category}
          </h3>
          <div className="space-y-2">
            {categoryExpenses.map((expense) => (
              <Card
                key={expense._id}
                className="p-4 flex items-center justify-between hover:bg-accent/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{expense.description}</p>
                  <p className="text-sm text-muted-foreground">
                    {expense.createdAt
                      ? new Date(expense.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "N/A"}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold min-w-[100px] text-right">
                    PKR {Number(expense.amount || 0).toLocaleString()}
                  </p>
                  <Button
                    onClick={() => onDelete(expense._id)}
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:bg-destructive/10"
                  >
                    ✕
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}

      {filteredExpenses.length === 0 && (
        <Card className="p-8 text-center rounded-2xl border border-neutral-200 bg-white">
          <p className="text-neutral-600">No expenses found</p>
        </Card>
      )}
    </div>
  );
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState([]);
  const [period, setPeriod] = useState("all");
  // typeof window !== "undefined" ? localStorage.getItem("token") : null;
  let token = "";
  useEffect(() => {
    token = localStorage.getItem("token");
    // console.log("toekn:", token);
  }, [token]);
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    async function fetchExpenses() {
      if (!token) return toast.error("Token not found");

      try {
        const res = await fetch(`${API_URL}/expenses/all`, {
          method: "GET",
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        if (res.ok) {
          setExpenses(Array.isArray(data) ? data : data.expenses || []);
        } else {
          toast.error(data.message || "Failed to fetch expenses");
        }
      } catch (err) {
        console.error(err);
        toast.error("Error fetching expenses");
      }
    }

    fetchExpenses();
  }, [token]);

  async function handleDelete(id) {
    if (!id) return toast.error("Expense ID missing");

    try {
      const res = await fetch(`${API_URL}/expenses/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || "Failed to delete expense");
      }

      setExpenses((prev) => prev.filter((e) => e._id !== id && e.id !== id));
      toast.success("Expense deleted");
    } catch (err) {
      console.error("Delete expense error:", err);
      toast.error(err.message || "Error deleting expense");
    }
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Expenses</h1>
        <p className="text-sm text-neutral-500">View and manage all expenses</p>
      </div>

      <Card className="p-3 rounded-2xl bg-white border border-neutral-200 mb-4">
        <div className="flex items-center gap-2">
          {["week", "month", "all"].map((p) => (
            <Button
              key={p}
              onClick={() => setPeriod(p)}
              variant="outline"
              className={`rounded-md px-4 ${
                period === p ? "bg-[#7a0a1b] text-white hover:bg-[#6a0817]" : ""
              }`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </Button>
          ))}
        </div>
      </Card>

      <ExpenseList
        expenses={expenses}
        period={period}
        onDelete={handleDelete}
      />
    </AppLayout>
  );
}
