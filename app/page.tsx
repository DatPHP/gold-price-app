"use client";
import useSWR from "swr";
import GoldTable from "@/components/GoldTable";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function Home() {
  const { data } = useSWR("/api/gold/latest", fetcher, {
    refreshInterval: 120000,
  });

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Giá vàng hôm nay
      </h1>

      {data && <GoldTable data={data} />}
    </main>
  );
}