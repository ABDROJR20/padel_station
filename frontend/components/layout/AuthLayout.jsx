"use client";
import React from "react";
import { Separator } from "@/components/ui/separator";

export default function AuthLayout({ title, description, children }) {
  return (
    <div className="grid min-h-dvh grid-cols-1 md:grid-cols-2">
      <div className="relative hidden md:block bg-neutral-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,.1),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,.08),transparent_35%)]" />
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-10">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">
              Padel Station
            </h1>
            <p className="text-neutral-400">Admin</p>
          </div>
          <div>
            <h2 className="text-2xl font-medium">Welcome Back</h2>
            <p className="text-neutral-400">
              Manage bookings, stock and expenses with ease.
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-1 text-sm text-neutral-500">{description}</p>
          </div>
          <Separator className="my-6" />
          {children}
        </div>
      </div>
    </div>
  );
}
