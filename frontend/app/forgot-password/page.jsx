"use client";
import React from "react";
import Link from "next/link";
import { FaEnvelope } from "react-icons/fa6";
import AuthLayout from "@/components/layout/AuthLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ForgotPassword() {
	function handleSubmit(e) {
		e.preventDefault();
	}

	return (
		<AuthLayout
			title="Forgot password"
			description="Enter your email to receive a password reset link."
		>
			<Card>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-5">
						<div>
							<Label htmlFor="email">Email</Label>
							<div className="relative">
								<span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
									<FaEnvelope />
								</span>
								<Input
									id="email"
									type="email"
									placeholder="you@company.com"
									className="pl-9"
									required
								/>
							</div>
						</div>
						<Button type="submit" className="w-full">
							Send reset link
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

