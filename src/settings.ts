// Shop-weite Einstellungen (Name, Hero-Text, Akzentfarbe …) – im Admin-Bereich änderbar
import { clip } from "./util.ts";

export interface Settings {
  shopName: string;
  brandIcon: string;
  heroEyebrow: string;
  heroTitle: string;
  heroText: string;
  heroIcon: string;
  accent: string;
  noticeText: string;
  footerText: string;
  privacyUrl: string;
  imprintUrl: string;
  contactEmail: string;
  payCashEnabled: string;
  payOnlineEnabled: string;
  payMethods: string;
  cancelEnabled: string;
  cancelHours: string;
  maintenanceEnabled: string;
  maintenanceTitle: string;
  maintenanceText: string;
  maintenanceUntil: string;
  contactPhone: string;
  contactAddress: string;
  contactHours: string;
  imprintText: string;
  privacyText: string;
  hideAfterHours: string;
  themes: string;
  discounts: string;
  decor: string;
}

export const DEFAULT_SETTINGS: Settings = {
  shopName: "Paradies Ticketshop",
  brandIcon: "🎟️",
  heroEyebrow: "Willkommen im Ticketshop",
  heroTitle: "Events erleben.\nDeinen Platz sichern.",
  heroText: "Entdecke kommende Veranstaltungen, wähle deine Plätze und sichere dir deine Tickets – schnell, übersichtlich und sicher.",
  heroIcon: "🎟️",
  accent: "#e43b4f",
  noticeText: "",
  footerText: "Gemeinsam erleben",
  privacyUrl: "",
  imprintUrl: "",
  contactEmail: "",
  payCashEnabled: "1",
  payOnlineEnabled: "0",
  payMethods: "auto",
  cancelEnabled: "1",
  cancelHours: "24",
  maintenanceEnabled: "0",
  maintenanceTitle: "Kurze Pause am Einlass",
  maintenanceText: "Wir überarbeiten gerade unseren Ticketshop. Schau bald wieder vorbei, dein Warenkorb bleibt auf diesem Gerät gespeichert.",
  maintenanceUntil: "",
  contactPhone: "",
  contactAddress: "",
  contactHours: "",
  imprintText: "",
  privacyText: "",
  hideAfterHours: "24",
  themes: "[]",
  discounts: "[]",
  decor: "[]"
};

export const ONLINE_METHODS = ["card", "paypal", "sepa_debit", "klarna", "link", "ideal", "bancontact", "eps", "p24", "twint", "amazon_pay", "revolut_pay"];

export async function getSettings(db: D1Database): Promise<Settings> {
  const res = await db.prepare("SELECT key, value FROM settings").all();
  const out: Settings = { ...DEFAULT_SETTINGS };
  for (const r of (res.results || []) as any[]) {
    if (r.key in out) (out as any)[r.key] = String(r.value);
  }
  return out;
}

const LIMITS: Record<keyof Settings, number> = {
  shopName: 60, brandIcon: 8, heroEyebrow: 60, heroTitle: 120, heroText: 400, heroIcon: 8,
  accent: 7, noticeText: 400, footerText: 120, privacyUrl: 300, imprintUrl: 300, contactEmail: 120,
  payCashEnabled: 1, payOnlineEnabled: 1, payMethods: 200, cancelEnabled: 1, cancelHours: 4,
  maintenanceEnabled: 1, maintenanceTitle: 80, maintenanceText: 400, maintenanceUntil: 80,
  contactPhone: 60, contactAddress: 300, contactHours: 200, imprintText: 8000, privacyText: 20000, hideAfterHours: 5, themes: 6000, discounts: 6000, decor: 8000
};

export async function saveSettings(db: D1Database, input: any): Promise<Settings> {
  const stmts: D1PreparedStatement[] = [];
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
    if (!(key in (input || {}))) continue;
    let value = clip(input[key], LIMITS[key]);
    if (key === "accent" && !/^#[0-9a-f]{6}$/i.test(value)) value = DEFAULT_SETTINGS.accent;
    if ((key === "privacyUrl" || key === "imprintUrl") && value && !/^(https?:\/\/|\/)/i.test(value)) value = "";
    if (key === "payCashEnabled" || key === "payOnlineEnabled" || key === "cancelEnabled" || key === "maintenanceEnabled") value = input[key] === true || input[key] === "1" ? "1" : "0";
    if (key === "cancelHours") value = String(Math.min(720, Math.max(0, Math.round(Number(value) || 0))));
    if (key === "hideAfterHours") value = value === "-1" ? "-1" : String(Math.min(8760, Math.max(0, Math.round(Number(value) || 0))));
    if (key === "themes" || key === "discounts" || key === "decor") { try { if (!Array.isArray(JSON.parse(value))) value = "[]"; } catch { continue; } }
    if (key === "payMethods") {
      const list = value.split(",").map((x) => x.trim()).filter((x) => ONLINE_METHODS.includes(x));
      value = value === "auto" || !list.length ? "auto" : list.join(",");
    }
    if (key === "shopName" && !value) value = DEFAULT_SETTINGS.shopName;
    stmts.push(db.prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(key, value));
  }
  if (stmts.length) await db.batch(stmts);
  return getSettings(db);
}
