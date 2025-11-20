"use client";
import React from "react";
import Link from "next/link";
import { FaEnvelopeOpenText } from "react-icons/fa6";
import AuthLayout from "@/components/layout/AuthLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function VerifyEmail() {
	function handleResend() {
		// resend email logic
	}

	return (
		<AuthLayout
			title="Verify your email"
			description="We sent a verification link to your email address."
		>
			<Card>
				<CardContent className="space-y-6">
					<div className="flex items-center gap-3 text-neutral-700">
						<FaEnvelopeOpenText className="h-5 w-5" />
						<p className="text-sm">
							Open your inbox and click the link to activate your account.
						</p>
					</div>
					<Button className="w-full" onClick={handleResend}>
						Resend email
					</Button>
					<p className="text-center text-sm text-neutral-600">
						Wrong email?{" "}
						<Link
							href="/sign-up"
							className="text-neutral-900 underline underline-offset-4"
						>
							Go back
						</Link>
					</p>
				</CardContent>
			</Card>
		</AuthLayout>
	);
}

