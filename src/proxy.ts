import { NextResponse, type NextRequest } from "next/server";
import { matchLocale } from "@/i18n/match-locale";

/** Sends visitors from the bare domain to the language they prefer. */
export function proxy(request: NextRequest) {
  const locale = matchLocale(request.headers.get("accept-language"));
  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = {
  matcher: "/",
};
