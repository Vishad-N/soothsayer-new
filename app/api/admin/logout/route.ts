import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminCookieOptions } from "@/lib/admin-session";
import { foreignOrigin } from "@/lib/form-guard";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (foreignOrigin(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const res = new NextResponse(null, { status: 303, headers: { Location: "/admin/registrations" } });
  res.cookies.set(ADMIN_COOKIE, "", { ...adminCookieOptions, maxAge: 0 });
  return res;
}
