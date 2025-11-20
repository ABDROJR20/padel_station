"use client";
import React, { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MembershipsPage() {
	const [tab, setTab] = useState("all"); // all | active | inactive

	// Placeholder membership plans; wire to real data later
	const plans = [];

	const filtered = useMemo(() => {
		if (tab === "all") return plans;
		return plans.filter((p) => (p.status || "inactive") === tab);
	}, [plans, tab]);

	const totalPlans = filtered.length;
	const avgPrice =
		totalPlans > 0
			? Math.round(
					filtered.reduce((s, p) => s + (Number(p.price) || 0), 0) / totalPlans
			  )
			: 0;
	const totalCourtHours = filtered.reduce(
		(s, p) => s + (Number(p.courtHours || 0)), 0
	);

	return (
		<AppLayout>
			<div className="mb-6">
				<h2 className="text-2xl sm:text-3xl font-bold text-foreground">Membership Plans</h2>
				<p className="text-sm text-neutral-500">Manage membership tiers</p>
			</div>

			<Card className="p-0 rounded-2xl border border-neutral-200 overflow-hidden">
				<div className="px-5 pt-5">
					<div className="flex items-center justify-between">
						<h3 className="text-lg font-semibold">Membership Plans</h3>
						<p className="text-sm text-neutral-500">{filtered.length} plans</p>
					</div>
					<div className="mt-3 flex flex-wrap items-center gap-2">
						<Button
							variant="outline"
							onClick={() => setTab("all")}
							className={`h-8 rounded-md px-3 ${tab === "all" ? "bg-[#7a0a1b] text-white hover:bg-[#6a0817]" : ""}`}
						>
							All
						</Button>
						<Button
							variant="outline"
							onClick={() => setTab("active")}
							className={`h-8 rounded-md px-3 ${tab === "active" ? "bg-[#7a0a1b] text-white hover:bg-[#6a0817]" : ""}`}
						>
							Active
						</Button>
						<Button
							variant="outline"
							onClick={() => setTab("inactive")}
							className={`h-8 rounded-md px-3 ${tab === "inactive" ? "bg-[#7a0a1b] text-white hover:bg-[#6a0817]" : ""}`}
						>
							Inactive
						</Button>
					</div>
				</div>

				<div className="px-5 py-16 text-center text-neutral-500">
					No membership plans found
				</div>

				<div className="border-t border-neutral-200 bg-neutral-50 px-5 py-5 grid grid-cols-1 sm:grid-cols-3 gap-6">
					<div>
						<p className="text-sm text-neutral-600">Total Plans</p>
						<p className="mt-1 text-2xl font-bold">{totalPlans}</p>
					</div>
					<div>
						<p className="text-sm text-neutral-600">Avg Price</p>
						<p className="mt-1 text-2xl font-bold">PKR {avgPrice.toLocaleString()}</p>
					</div>
					<div>
						<p className="text-sm text-neutral-600">Total Court Hours</p>
						<p className="mt-1 text-2xl font-bold">{totalCourtHours}</p>
					</div>
				</div>
			</Card>
		</AppLayout>
	);
}

