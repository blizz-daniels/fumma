import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ module: "loans", message: "List loans endpoint placeholder" });
}

export async function POST() {
  return NextResponse.json({ module: "loans", message: "Create loan application endpoint placeholder" }, { status: 201 });
}
