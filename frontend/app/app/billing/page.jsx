"use client";
import React, { useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function BillingPage() {
	// Placeholder data; wire up to real billing later
	const [period, setPeriod] = useState("all");
	const [status, setStatus] = useState("all");
	const [billMonth, setBillMonth] = useState(() => {
		const d = new Date();
		return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
	});

	const totalBilled = 0;
	const totalPaid = 0;
	const overdue = 0;

	return (
		<AppLayout>
			<div className="mb-6">
				<h2 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h2>
				<p className="text-sm text-neutral-500">Billing overview</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Card className="p-6 rounded-2xl border border-neutral-200">
					<p className="text-sm text-neutral-600">Total Billed</p>
					<p className="mt-4 text-2xl font-bold">PKR {totalBilled.toLocaleString()}</p>
				</Card>
				<Card className="p-6 rounded-2xl border border-emerald-200 bg-emerald-50">
					<p className="text-sm text-emerald-700">Total Paid</p>
					<p className="mt-4 text-2xl font-bold text-emerald-700">PKR {totalPaid.toLocaleString()}</p>
				</Card>
				<Card className="p-6 rounded-2xl border border-red-200 bg-red-50">
					<p className="text-sm text-red-700">Overdue</p>
					<p className="mt-4 text-2xl font-bold text-red-700">PKR {overdue.toLocaleString()}</p>
				</Card>
			</div>

			<Card className="mt-4 p-4 rounded-2xl border border-neutral-200">
				<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
					<div>
						<p className="mb-1 text-sm text-neutral-700">Period</p>
						<select
							value={period}
							onChange={(e) => setPeriod(e.target.value)}
							className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
						>
							<option value="all">All Periods</option>
							<option value="this_month">This Month</option>
							<option value="last_month">Last Month</option>
							<option value="this_week">This Week</option>
						</select>
					</div>
					<div>
						<p className="mb-1 text-sm text-neutral-700">Status</p>
						<select
							value={status}
							onChange={(e) => setStatus(e.target.value)}
							className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white"
						>
							<option value="all">All Status</option>
							<option value="paid">Paid</option>
							<option value="pending">Pending</option>
							<option value="overdue">Overdue</option>
						</select>
					</div>
					<div>
						<p className="mb-1 text-sm text-neutral-700">Generate Bills</p>
						<Input
							type="month"
							value={billMonth}
							onChange={(e) => setBillMonth(e.target.value)}
							className="w-full"
						/>
					</div>
					<div className="flex items-end">
						<Button className="w-full bg-[#7a0a1b] hover:bg-[#6a0817] text-white">Generate</Button>
					</div>
				</div>
			</Card>

			<Card className="mt-6 p-10 rounded-2xl border border-neutral-200 text-center text-neutral-500">
				No billing records found
			</Card>
		</AppLayout>
	);
}

