import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ module: "reports", message: "Financial reports generation placeholder" });
}
