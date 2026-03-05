import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const latest = await prisma.goldDailyPrice.findMany({
      orderBy: { date: "desc" }
    });

    return NextResponse.json(latest);
  } catch (error) {
    console.error("Error fetching gold prices:", error);
    return NextResponse.json(
      { error: "Failed to fetch gold prices", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}