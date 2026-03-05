import { NextResponse } from "next/server";
import { fetchAndSaveDailyGold } from "@/lib/goldService";

export async function GET() {
  await fetchAndSaveDailyGold();
  return NextResponse.json({ success: true });
}