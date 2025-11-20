"use client";
import React from "react";
import AppLayout from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";

export default function OwnersPage() {
	// Placeholder data; replace with real data when available
	const owners = []; // [{ id, name, phone, role: "owner", status: "active" }]
	const usages = []; // [{ ownerId, courtHoursUsed, totalConsumptionCost }]
	const billings = []; // [{ ownerId, totalAmount, paymentStatus: "paid" | "unpaid" }]
	const consumptions = []; // [{ consumedBy: ownerId }]

	const activeOwners = owners.filter(
		(o) => o.role === "owner" && o.status === "active"
	);

	function getOwnerStats(ownerId) {
		const ownerUsages = usages.filter((u) => u.ownerId === ownerId);
		const ownerBillings = billings.filter((b) => b.ownerId === ownerId);
		const ownerConsumptions = consumptions.filter(
			(c) => c.consumedBy === ownerId
		);

		const totalHoursUsed = ownerUsages.reduce(
			(sum, u) => sum + (u.courtHoursUsed || 0),
			0
		);
		const totalConsumptionCost = ownerUsages.reduce(
			(sum, u) => sum + (u.totalConsumptionCost || 0),
			0
		);
		const totalBilled = ownerBillings.reduce(
			(sum, b) => sum + (b.totalAmount || 0),
			0
		);
		const totalPaid = ownerBillings
			.filter((b) => b.paymentStatus === "paid")
			.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
		const outstandingAmount = totalBilled - totalPaid;
		const itemsConsumed = ownerConsumptions.length;

		return {
			totalHoursUsed,
			totalConsumptionCost,
			totalBilled,
			totalPaid,
			outstandingAmount,
			itemsConsumed,
			bookingCount: ownerUsages.length,
		};
	}

	const totalActiveOwners = activeOwners.length;
	const totalHoursUsedAll = usages.reduce(
		(sum, u) => sum + (u.courtHoursUsed || 0),
		0
	);
	const totalBilledAll = billings.reduce(
		(sum, b) => sum + (b.totalAmount || 0),
		0
	);
	const totalPaidAll = billings
		.filter((b) => b.paymentStatus === "paid")
		.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
	const totalOutstandingAll = totalBilledAll - totalPaidAll;

	return (
		<AppLayout>
			<div className="mb-6">
				<h2 className="text-2xl sm:text-3xl font-bold text-foreground">Owner Dashboard</h2>
				<p className="text-sm text-neutral-500">Owners usage and billing overview</p>
			</div>

			<div className="space-y-6">
				{/* Summary Cards */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					<Card className="p-4 rounded-2xl border border-neutral-200 bg-white">
						<p className="text-sm text-muted-foreground">Active Owners</p>
						<p className="text-3xl font-bold">{totalActiveOwners}</p>
					</Card>
					<Card className="p-4 rounded-2xl border border-neutral-200 bg-white">
						<p className="text-sm text-muted-foreground">Total Hours Used</p>
						<p className="text-3xl font-bold">{totalHoursUsedAll}</p>
					</Card>
					<Card className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
						<p className="text-sm text-blue-700 font-medium">Total Billed</p>
						<p className="text-3xl font-bold text-blue-700">
							PKR {totalBilledAll.toLocaleString()}
						</p>
					</Card>
					<Card className="p-4 rounded-2xl bg-green-50 border border-green-200">
						<p className="text-sm text-green-700 font-medium">Paid Amount</p>
						<p className="text-3xl font-bold text-green-700">
							PKR {totalPaidAll.toLocaleString()}
						</p>
					</Card>
				</div>

				{/* Outstanding Amount */}
				{totalOutstandingAll > 0 && (
					<Card className="p-6 rounded-2xl bg-red-50 border border-red-200">
						<div className="flex justify-between items-center">
							<div>
								<p className="text-sm text-red-700 font-medium">Outstanding Amount</p>
								<p className="text-3xl font-bold text-red-700">
									PKR {totalOutstandingAll.toLocaleString()}
								</p>
							</div>
							<div className="text-right text-sm text-red-600">
								This amount is pending payment from owners
							</div>
						</div>
					</Card>
				)}

				{/* Owner Details */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					{activeOwners.map((owner) => {
						const stats = getOwnerStats(owner.id);
						return (
							<Card key={owner.id} className="p-6 rounded-2xl border border-neutral-200 bg-white">
								<div className="mb-4">
									<h3 className="text-lg font-bold">{owner.name}</h3>
									<p className="text-sm text-muted-foreground">{owner.phone}</p>
								</div>

								<div className="grid grid-cols-2 gap-3 text-sm">
									<div>
										<p className="text-muted-foreground">Court Hours</p>
										<p className="font-bold text-lg">{stats.totalHoursUsed} hrs</p>
									</div>
									<div>
										<p className="text-muted-foreground">Bookings</p>
										<p className="font-bold text-lg">{stats.bookingCount}</p>
									</div>
									<div>
										<p className="text-muted-foreground">Items Used</p>
										<p className="font-bold text-lg">{stats.itemsConsumed}</p>
									</div>
									<div>
										<p className="text-muted-foreground">Consumption Cost</p>
										<p className="font-bold text-lg">
											PKR {stats.totalConsumptionCost.toLocaleString()}
										</p>
									</div>
								</div>

								<div className="mt-4 pt-4 border-t space-y-2">
									<div className="flex justify-between">
										<span className="text-muted-foreground">Total Billed</span>
										<span className="font-semibold">
											PKR {stats.totalBilled.toLocaleString()}
										</span>
									</div>
									<div className="flex justify-between">
										<span className="text-muted-foreground">Paid</span>
										<span className="font-semibold text-green-600">
											PKR {stats.totalPaid.toLocaleString()}
										</span>
									</div>
									<div className="flex justify-between pt-2 border-t">
										<span className="font-bold">Outstanding</span>
										<span
											className={`font-bold text-lg ${
												stats.outstandingAmount > 0
													? "text-red-600"
													: "text-green-600"
											}`}
										>
											PKR {stats.outstandingAmount.toLocaleString()}
										</span>
									</div>
								</div>
							</Card>
						);
					})}
				</div>

				{activeOwners.length === 0 && (
					<Card className="p-8 rounded-2xl border border-neutral-200 bg-white">
						<p className="text-center text-muted-foreground">
							No active owners found
						</p>
					</Card>
				)}
			</div>
		</AppLayout>
	);
}

