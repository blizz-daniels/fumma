import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ module: "members", message: "List members endpoint placeholder" });
}

export async function POST() {
  return NextResponse.json({ module: "members", message: "Create member endpoint placeholder" }, { status: 201 });
}
