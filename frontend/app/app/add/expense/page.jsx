"use client";
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useExpenses } from "@/context/ExpensesContext";

const CATEGORIES = [
  "Maintance",
  "Staff",
  "Marketing",
  "Utilities",
  "Supplies",
  "Equipment",
  "Cleaning",
  "Food & Beverage",
  "Transportation",
  "Other",
];

export default function AddExpensePage() {
  const { addExpense } = useExpenses();
  const [formData, setFormData] = useState({
    description: "",
    category: "Other",
    amount: "",
  });

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : "";
  const API = process.env.NEXT_PUBLIC_API_URL; // e.g., http://localhost:8000/api

  async function handleSubmit(e) {
    e.preventDefault();

    // Frontend validation
    if (!formData.description || !formData.amount) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const response = await fetch(`${API}/expenses/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          description: formData.description,
          category: formData.category,
          amount: parseFloat(formData.amount),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.message || "Failed to add expense");
        return;
      }

      // Add expense to context
      addExpense({
        id: data._id || Date.now(),
        description: formData.description,
        category: formData.category,
        amount: parseFloat(formData.amount),
      });

      toast.success("Expense added successfully");

      // Reset form
      setFormData({ description: "", category: "Other", amount: "" });
    } catch (err) {
      console.log(err);
      toast.error("Server error while adding expense");
    }
  }

  return (
    <AppLayout>
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
          Add Expense
        </h2>
        <p className="text-sm text-neutral-500">Record a new expense</p>
      </div>
      <Card className="p-6 rounded-2xl border border-neutral-200 bg-white">
        <h3 className="text-xl font-semibold mb-6">Add Expense</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label
              htmlFor="description"
              className="block text-sm font-medium mb-2"
            >
              Expense Description
            </Label>
            <Input
              id="description"
              type="text"
              placeholder="e.g., Court Maintenance, Staff Payment"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full"
            />
          </div>

          <div>
            <Label
              htmlFor="category"
              className="block text-sm font-medium mb-2"
            >
              Category
            </Label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white text-foreground"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="amount" className="block text-sm font-medium mb-2">
              Amount (PKR)
            </Label>
            <Input
              id="amount"
              type="number"
              placeholder="0"
              value={formData.amount}
              onChange={(e) =>
                setFormData({ ...formData, amount: e.target.value })
              }
              className="w-full"
              min="0"
              step="0.01"
            />
          </div>

          <Button
            type="submit"
            className="w-full mt-6 bg-[#7a0a1b] hover:bg-[#6a0817] text-white"
          >
            Add Expense
          </Button>
        </form>
      </Card>
    </AppLayout>
  );
}
