/**
 * Typical general-admission prices (USD, walk-up/standard, before tax & fees).
 * Approximate — prices change; users are told to verify before visiting.
 * adult/child of 0 = free. `note` explains ages or ranges.
 */
export interface Price {
  adult: number;
  child: number;
  note?: string;
}

const FREE: Price = { adult: 0, child: 0 };

export const PRICES: Record<string, Price> = {
  "central-park": FREE,
  "met-museum": { adult: 30, child: 0, note: "Kids under 12 free; NY residents pay what you wish" },
  "empire-state": { adult: 44, child: 38, note: "Kids 6–12; under 6 free" },
  "top-of-the-rock": { adult: 40, child: 34, note: "Kids 6–12; under 6 free" },
  "statue-of-liberty": { adult: 25, child: 14, note: "Ferry incl. Ellis Island; kids 4–12" },
  "911-memorial": { adult: 36, child: 15, note: "Museum; kids 7–12. Memorial plaza free" },
  "brooklyn-bridge": FREE,
  "high-line": FREE,
  "one-world": { adult: 45, child: 39, note: "Kids 6–12; under 6 free" },
  amnh: { adult: 28, child: 16, note: "Kids 3–12; NY/NJ/CT residents pay what you wish" },
  "times-square": FREE,
  "grand-central": FREE,
  moma: { adult: 30, child: 0, note: "Under 16 free" },
  rockefeller: FREE,
  "ellis-island": { adult: 0, child: 0, note: "Included with Statue of Liberty ferry ticket" },
  broadway: { adult: 120, child: 120, note: "Typical; ranges ~$60–$300+ by show and seat" },
  summit: { adult: 43, child: 37, note: "Kids 6–12; under 6 free" },
  edge: { adult: 40, child: 34, note: "Kids 6–12; under 6 free" },
  "chelsea-market": FREE,
  "st-patricks": FREE,
  "bk-heights": FREE,
  dumbo: FREE,
  intrepid: { adult: 36, child: 26, note: "Kids 5–12; under 5 free" },
  "bryant-park": FREE,
  nypl: FREE,
  "fifth-ave": FREE,
  "wall-street": FREE,
  "si-ferry": FREE,
  oculus: FREE,
  chinatown: FREE,
  soho: FREE,
  "washington-sq": FREE,
  frick: { adult: 30, child: 0, note: "Under 10 not admitted; 10–17 must be with adult (free)" },
  guggenheim: { adult: 30, child: 0, note: "Under 12 free" },
  whitney: { adult: 30, child: 0, note: "Under 18 free" },
  tenement: { adult: 30, child: 25, note: "Guided tours only; ages vary by tour" },
  bbg: { adult: 18, child: 0, note: "Under 12 free" },
  "prospect-park": FREE,
  "coney-island": { adult: 0, child: 0, note: "Beach & boardwalk free; rides extra" },
  "yankee-stadium": { adult: 35, child: 35, note: "Game tickets vary widely; tours ~$35" },
  cloisters: { adult: 30, child: 0, note: "Kids under 12 free" },
  "roosevelt-tram": { adult: 2.9, child: 0, note: "Subway fare each way; kids under 44\" free" },
  flatiron: FREE,
  "union-square": FREE,
  "radio-city": { adult: 40, child: 40, note: "Tour; show tickets vary" },
  msg: { adult: 40, child: 40, note: "Tour; event tickets vary" },
  mcny: { adult: 20, child: 0, note: "Under 20 free" },
  "lincoln-center": { adult: 0, child: 0, note: "Plaza free; performances vary" },
  "battery-park": FREE,
  "little-island": FREE,
};

const money = (n: number) => (n === 0 ? "Free" : `$${Number.isInteger(n) ? n : n.toFixed(2)}`);

/** "Adults $30 · Kids Free" — or null for unknown places. */
export function formatPrice(id: string): string | null {
  const p = PRICES[id];
  if (!p) return null;
  if (p.adult === 0 && p.child === 0) return "Free for adults & kids";
  return `Adults ${money(p.adult)} · Kids ${money(p.child)}`;
}

export function priceNote(id: string): string | undefined {
  return PRICES[id]?.note;
}
