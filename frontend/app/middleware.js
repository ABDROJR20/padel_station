// app/middleware.js
import { NextResponse } from "next/server";

export function middleware(req) {
  const token = req.cookies.get("token") || null; // token ya cookie se fetch karo
  const url = req.nextUrl.clone();

  // Agar user login page pe nahi hai aur token missing hai
  if (!token && !url.pathname.startsWith("/login")) {
    url.pathname = "/login"; // redirect to login page
    return NextResponse.redirect(url);
  }

  // Agar token hai ya login page hai → allow
  return NextResponse.next();
}

// Ye pages / routes pe apply karni hai
export const config = {
  matcher: [
    "/app/:path*", // /app/* routes protected
    "/dashboard/:path*",
  ],
};
