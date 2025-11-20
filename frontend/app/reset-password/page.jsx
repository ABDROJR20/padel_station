"use client";
import React from "react";
import Link from "next/link";
import { FaLock } from "react-icons/fa6";
import AuthLayout from "@/components/layout/AuthLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ResetPassword() {
	function handleSubmit(e) {
		e.preventDefault();
	}

	return (
		<AuthLayout
			title="Reset password"
			description="Choose a strong password to secure your account."
		>
			<Card>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-5">
						<div>
							<Label htmlFor="password">New password</Label>
							<div className="relative">
								<span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
									<FaLock />
								</span>
								<Input
									id="password"
									type="password"
									placeholder="••••••••"
									className="pl-9"
									required
								/>
							</div>
						</div>
						<div>
							<Label htmlFor="confirm">Confirm password</Label>
							<div className="relative">
								<span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
									<FaLock />
								</span>
								<Input
									id="confirm"
									type="password"
									placeholder="••••••••"
									className="pl-9"
									required
								/>
							</div>
						</div>
						<Button type="submit" className="w-full">
							Update password
						</Button>
					</form>
					<p className="mt-6 text-center text-sm text-neutral-600">
						Back to{" "}
						<Link
							href="/sign-in"
							className="text-neutral-900 underline underline-offset-4"
						>
							sign in
						</Link>
					</p>
				</CardContent>
			</Card>
		</AuthLayout>
	);
}

