"use client";
import React, { useMemo, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function UsersPage() {
	const [tab, setTab] = useState("all"); // all | active | inactive | suspended

	// Placeholder users; wire to real data later
	const users = [];

	const filtered = useMemo(() => {
		if (tab === "all") return users;
		return users.filter((u) => (u.status || "inactive") === tab);
	}, [users, tab]);

	return (
		<AppLayout>
			<div className="mb-6">
				<h2 className="text-2xl sm:text-3xl font-bold text-foreground">Users</h2>
				<p className="text-sm text-neutral-500">Manage user accounts</p>
			</div>

			<Card className="p-0 rounded-2xl border border-neutral-200 overflow-hidden">
				<div className="px-5 pt-5">
					<div className="flex items-center justify-between">
						<h3 className="text-lg font-semibold">Users</h3>
						<p className="text-sm text-neutral-500">{filtered.length} users</p>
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
						<Button
							variant="outline"
							onClick={() => setTab("suspended")}
							className={`h-8 rounded-md px-3 ${tab === "suspended" ? "bg-[#7a0a1b] text-white hover:bg-[#6a0817]" : ""}`}
						>
							Suspended
						</Button>
					</div>
				</div>

				<div className="px-5 pb-8 pt-10 text-center text-neutral-500">
					No users found
				</div>
			</Card>
		</AppLayout>
	);
}

