"use client";
import React, { useMemo } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { useExpenses } from "@/context/ExpensesContext";

export default function SummaryPage() {
	const { expenses } = useExpenses();
	const now = new Date();

	// Weekly summary (Sun start to match design; can switch to Mon if needed)
	const weekStart = new Date(now);
	weekStart.setDate(now.getDate() - now.getDay());
	weekStart.setHours(0, 0, 0, 0);

	const weekExpenses = useMemo(
		() => expenses.filter((e) => new Date(e.date) >= weekStart),
		[expenses, weekStart]
	);
	const weekTotal = useMemo(
		() => weekExpenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0),
		[weekExpenses]
	);

	// Monthly summary
	const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
	const monthExpenses = useMemo(
		() => expenses.filter((e) => new Date(e.date) >= monthStart),
		[expenses, monthStart]
	);
	const monthTotal = useMemo(
		() => monthExpenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0),
		[monthExpenses]
	);

	// Category breakdown
	const { sortedCategories, categoryBreakdown, totalAll } = useMemo(() => {
		const breakdown = {};
		for (const e of expenses) {
			const cat = e.category || "Other";
			breakdown[cat] = (breakdown[cat] || 0) + (Number(e.amount) || 0);
		}
		const sorted = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
		const total = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
		return { sortedCategories: sorted, categoryBreakdown: breakdown, totalAll: total };
	}, [expenses]);

	const avgPerTxn = expenses.length > 0 ? Math.round(totalAll / expenses.length) : 0;
	const daysTracked = new Set(expenses.map((e) => new Date(e.date).toDateString())).size;

	return (
		<AppLayout>
			<div className="mb-6">
				<h2 className="text-2xl sm:text-3xl font-bold text-foreground">Summary</h2>
				<p className="text-sm text-neutral-500">Financial summary and analytics</p>
			</div>

			<div className="space-y-4">
				{/* Weekly vs Monthly */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<Card className="p-6 bg-blue-50 border border-blue-200 rounded-2xl">
						<p className="text-sm font-medium text-neutral-600 mb-2">Weekly Summary</p>
						<p className="text-3xl font-bold text-blue-600 mb-4">
							PKR {weekTotal.toLocaleString()}
						</p>
						<p className="text-xs text-neutral-500">{weekExpenses.length} transactions</p>
					</Card>
					<Card className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl">
						<p className="text-sm font-medium text-neutral-600 mb-2">Monthly Summary</p>
						<p className="text-3xl font-bold text-emerald-600 mb-4">
							PKR {monthTotal.toLocaleString()}
						</p>
						<p className="text-xs text-neutral-500">{monthExpenses.length} transactions</p>
					</Card>
				</div>

				{/* Category Breakdown */}
				<Card className="p-6 rounded-2xl border border-neutral-200 bg-white">
					<h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
					<div className="space-y-3">
						{sortedCategories.map(([category, amount]) => {
							const percentage = (amount / (totalAll || 1)) * 100;
							return (
								<div key={category}>
									<div className="flex justify-between mb-1">
										<p className="font-medium">{category}</p>
										<p className="text-sm font-semibold">
											PKR {Number(amount || 0).toLocaleString()}
										</p>
									</div>
									<div className="w-full bg-neutral-100 rounded-full h-2 overflow-hidden">
										<div
											className="bg-neutral-900 h-full rounded-full transition-all duration-300"
											style={{ width: `${percentage}%` }}
										/>
									</div>
									<p className="text-xs text-neutral-500 mt-1">{percentage.toFixed(1)}%</p>
								</div>
							);
						})}
						{sortedCategories.length === 0 && (
							<p className="text-sm text-neutral-500">No spending yet.</p>
						)}
					</div>
				</Card>

				{/* Overall Statistics */}
				<Card className="p-6 bg-red-50 border border-red-200 rounded-2xl">
					<h3 className="text-lg font-semibold mb-4">Overall Statistics</h3>
					<div className="grid grid-cols-2 md:grid-cols-3 gap-4">
						<div>
							<p className="text-sm text-neutral-600 mb-1">Total Expenses</p>
							<p className="text-2xl font-bold">PKR {totalAll.toLocaleString()}</p>
						</div>
						<div>
							<p className="text-sm text-neutral-600 mb-1">Total Transactions</p>
							<p className="text-2xl font-bold">{expenses.length}</p>
						</div>
						<div>
							<p className="text-sm text-neutral-600 mb-1">Average Per Transaction</p>
							<p className="text-2xl font-bold">PKR {avgPerTxn.toLocaleString()}</p>
						</div>
						<div>
							<p className="text-sm text-neutral-600 mb-1">Categories</p>
							<p className="text-2xl font-bold">{Object.keys(categoryBreakdown).length}</p>
						</div>
						<div>
							<p className="text-sm text-neutral-600 mb-1">Days Tracked</p>
							<p className="text-2xl font-bold">{daysTracked}</p>
						</div>
					</div>
				</Card>
			</div>
		</AppLayout>
	);
}

