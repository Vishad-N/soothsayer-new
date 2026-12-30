import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCookieOptions, checkPassword, createSession } from "@/lib/admin-session";
import { rateLimited, readForm } from "@/lib/form-guard";

export const runtime = "nodejs";

// a relative address: behind the proxy the server does not know the public one
const back = (query = "") => new NextResponse(null, { status: 303, headers: { Location: `/admin/registrations${query}` } });

export async function POST(req: Request) {
  const body = await readForm(req);
  if (body instanceof Response) return body;
  if (rateLimited(req, "admin-login:")) return back("?error=limit");

  // not trimmed: the password is compared exactly as typed
  const session = typeof body.password === "string" && checkPassword(body.password) ? createSession() : null;
  if (!session) return back("?error=password");

  const res = back();
  res.cookies.set(ADMIN_COOKIE, session, adminCookieOptions);
  return res;
}
