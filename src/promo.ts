// Ablauf vergangener Events und Rabatte (serverseitig maßgeblich)
const berlin = (ms: number) => new Date(ms).toLocaleString("sv-SE", { timeZone: "Europe/Berlin" }).replace(" ", "T").slice(0, 16);

/** hours = -1: nie ausblenden */
export const isExpired = (date: string, hours: string) => Number(hours) >= 0 && date < berlin(Date.now() - Number(hours) * 3600000);

/** Höchster gerade gültiger Rabatt für ein Event (Rabatte werden nicht addiert) */
export function bestDiscount(json: string, eventId: string): { percent: number; reason: string } | null {
  const today = berlin(Date.now()).slice(0, 10);
  let list: any[] = [];
  try { list = JSON.parse(json); } catch { /* keine Rabatte */ }
  let best: { percent: number; reason: string } | null = null;
  for (const d of list) {
    const percent = Math.min(100, Number(d?.percent) || 0);
    if (!d?.on || percent <= 0 || (d.eventId && d.eventId !== eventId) || (d.from && today < d.from) || (d.to && today > d.to)) continue;
    if (!best || percent > best.percent) best = { percent, reason: String(d.reason || "Rabatt").slice(0, 60) };
  }
  return best;
}
