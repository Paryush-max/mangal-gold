import { NextResponse } from "next/server";

const API_KEY = process.env.GOLD_API_KEY;

async function fetchMetal(symbol: string) {
  const res = await fetch(`https://www.goldapi.io/api/${symbol}/USD`, {
    headers: {
      "x-access-token": API_KEY!,
      "Content-Type": "application/json",
    },
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Failed to fetch ${symbol}`);
  return res.json();
}

export async function GET() {
  try {
    const [gold, silver, forex] = await Promise.all([
      fetchMetal("XAU"),
      fetchMetal("XAG"),
      fetch("https://open.er-api.com/v6/latest/USD", {
        next: { revalidate: 3600 },
      }).then((r) => r.json()),
    ]);

    const usdToInr: number = forex.rates.INR;

    // Current price per gram in INR
    const goldINR = (gold.price / 31.1035) * usdToInr;
    const silverINR = (silver.price / 31.1035) * usdToInr;

    // Previous close per gram in INR
    // gold.prev_close_price = previous closing price per troy oz in USD
    const goldPrevINR = (gold.prev_close_price / 31.1035) * usdToInr;
    const silverPrevINR = (silver.prev_close_price / 31.1035) * usdToInr;

    // Change in INR per gram
    const goldChange = goldINR - goldPrevINR;
    const silverChange = silverINR - silverPrevINR;

    // Change percentage
    const goldChangePct = (goldChange / goldPrevINR) * 100;
    const silverChangePct = (silverChange / silverPrevINR) * 100;

    return NextResponse.json({
      gold24k: Math.round(goldINR),
      gold22k: Math.round(goldINR * 22 / 24),
      gold18k: Math.round(goldINR * 18 / 24),
      silver: Math.round(silverINR * 100) / 100,

      // Changes per gram in INR
      goldChange: Math.round(goldChange),
      gold22kChange: Math.round(goldChange * 22 / 24),
      gold18kChange: Math.round(goldChange * 18 / 24),
      silverChange: Math.round(silverChange * 100) / 100,

      // Percentage changes
      goldChangePct: Math.round(goldChangePct * 100) / 100,
      silverChangePct: Math.round(silverChangePct * 100) / 100,

      updated: new Date().toISOString(),
    });

  } catch {
    return NextResponse.json({
      gold24k: 8950,
      gold22k: 8204,
      gold18k: 6713,
      silver: 98.50,
      goldChange: 0,
      gold22kChange: 0,
      gold18kChange: 0,
      silverChange: 0,
      goldChangePct: 0,
      silverChangePct: 0,
      updated: null,
    });
  }
}