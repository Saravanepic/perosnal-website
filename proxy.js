import { NextResponse } from "next/server";

// Remembers the visitor's country (from Vercel) so components/Local.js can show US/UK rates.
// Pages stay static: everyone gets the same HTML and prices are swapped in the browser.
export function proxy(request) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country");
  if (country) response.cookies.set("cc", country, { path: "/", maxAge: 86400, sameSite: "lax" });
  return response;
}

export const config = { matcher: ["/((?!_next|_vercel|.*\\..*).*)"] };
