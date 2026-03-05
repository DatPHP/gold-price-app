import { prisma } from "./prisma";

const API_CONFIG = [
  { type: "WORLD", url: "https://www.vang.today/api/prices?type=XAUUSD", currency: "USD" },
  { type: "SJC", url: "https://www.vang.today/api/prices?type=SJL1L10", currency: "VND" },
  { type: "RING", url: "https://www.vang.today/api/prices?type=SJ9999", currency: "VND" },
];

export async function fetchAndSaveDailyGold() {
  const today = new Date();
  today.setHours(0,0,0,0);

  for (const item of API_CONFIG) {
    const res = await fetch(item.url);
    const json = await res.json();

    const price = json?.data?.[0]?.sell;
    if (!price) continue;

    await prisma.goldDailyPrice.upsert({
      where: {
        type_date: {
          type: item.type,
          date: today
        }
      },
      update: { price },
      create: {
        type: item.type,
        price,
        currency: item.currency,
        date: today
      }
    });
  }
}