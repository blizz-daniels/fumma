import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ module: "notifications", message: "Send notification job placeholder" }, { status: 202 });
}
