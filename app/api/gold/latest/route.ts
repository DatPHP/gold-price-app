import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const latest = await prisma.goldDailyPrice.findMany({
    orderBy: { date: "desc" }
  });

  return NextResponse.json(latest);
}