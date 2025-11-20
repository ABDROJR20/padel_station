"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";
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

const sections = [
	{
		title: "MAIN",
		items: [
			{ to: "/home", label: "Home", icon: BarChart3 },
			{ to: "/bookings", label: "Bookings", icon: CalendarCheck2 },
			{ to: "/stock", label: "Stock", icon: Package },
			{ to: "/app/expenses", label: "Expenses", icon: TrendingUp },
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
			{ to: "/owners", label: "Owners", icon: BarChart3 },
			{ to: "/app/summary", label: "Summary", icon: BarChart },
			{ to: "/app/billing", label: "Billing", icon: CreditCard },
			{ to: "/app/users", label: "Users", icon: Users },
			{ to: "/app/memberships", label: "Memberships", icon: IdCard },
		],
	},
];

function SidebarLink({ to, label, icon: Icon, end = false }) {
	const pathname = usePathname();
	const isActive = end ? pathname === to : pathname.startsWith(to);
	
	return (
		<Link
			href={to}
			className={cn(
				"flex items-center gap-3 rounded-md px-3 py-2 text-sm text-[oklch(0.145_0_0)] hover:bg-neutral-100",
				isActive && "bg-neutral-900 text-white hover:bg-neutral-900"
			)}
		>
			<Icon className="h-4 w-4" />
			<span className="leading-none">{label}</span>
		</Link>
	);
}

export default function Sidebar() {
	return (
		<aside className="hidden w-64 shrink-0 border-r border-neutral-200 bg-neutral-100 md:block">
			<div className="mb-2 px-4 py-4">
				<h2 className="text-2xl font-bold text-[oklch(0.205_0_0)]">Padel Station</h2>
				<p className="text-xs text-neutral-500">Admin</p>
			</div>
			<Separator className="w-full mt-3 bg-neutral-200" />
			<div className="px-4 py-4">
				<div className="space-y-6">
					{sections.map((section) => (
						<div key={section.title}>
							<p className="px-3 pb-2 text-xs font-medium tracking-wide text-neutral-500">
								{section.title}
							</p>
							<nav className="space-y-1">
								{section.items.map((item) => {
									const isHome = item.to === "/home";
									return <SidebarLink key={item.label} {...item} end={isHome} />;
								})}
							</nav>
						</div>
					))}
				</div>
			</div>
		</aside>
	);
}

