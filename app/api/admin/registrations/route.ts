import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE, validSession } from "@/lib/admin-session";
import { forWebinar, getRegistrations, toCsv } from "@/lib/registrations";

export const runtime = "nodejs";

const PRIVATE = { "Cache-Control": "private, no-store" };

export async function GET(req: Request) {
  if (!validSession((await cookies()).get(ADMIN_COOKIE)?.value)) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });

  const result = await getRegistrations();
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.error === "not_configured" ? 503 : 502, headers: PRIVATE });

  const webinar = new URL(req.url).searchParams.get("webinar") ?? "";
  return new NextResponse(toCsv(forWebinar(result.rows, webinar)), {
    headers: {
      ...PRIVATE,
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="webinar-registrations.csv"',
    },
  });
}
