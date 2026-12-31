import express from "express";
import { randomUUID, timingSafeEqual } from "node:crypto";
import { existsSync } from "node:fs";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DEVICES, EXTRAS, PAY_METHODS, PLAN_PRICES, SHOP_TYPES, type Order, type Plan } from "../shared/order";

try { process.loadEnvFile(); } catch { /* no .env file */ }
const here = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(here, "data", "orders.jsonl");
const app = express();
app.use(express.json({ limit: "10kb" }));

// Simple per-address limit: 10 orders every 10 minutes
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 10;
}

function parse(body: any): Order | null {
  const text = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 120) : "");
  const o: Order = {
    name: text(body?.name), shop: text(body?.shop), whatsapp: text(body?.whatsapp),
    type: text(body?.type), plan: text(body?.plan) as Plan, device: "", extra: [], pay: "",
  };
  if (!o.name || !o.shop || !/^\+?[\d ()-]{7,20}$/.test(o.whatsapp)) return null;
  if (!SHOP_TYPES.includes(o.type) || !Object.hasOwn(PLAN_PRICES, o.plan)) return null;
  if (o.plan !== "Basic") {
    o.device = text(body.device);
    o.extra = Array.isArray(body.extra) ? EXTRAS.filter((e) => body.extra.includes(e)) : [];
    if (!DEVICES.includes(o.device)) return null;
  }
  if (o.plan !== "Custom") {
    o.pay = text(body.pay);
    if (!PAY_METHODS.includes(o.pay)) return null;
  }
  return o;
}

app.post("/api/orders", async (req, res) => {
  if (limited(req.ip ?? "")) return void res.status(429).json({ error: "Too many requests" });
  const order = parse(req.body);
  if (!order) return void res.status(400).json({ error: "Invalid order" });
  const saved = { id: randomUUID(), createdAt: new Date().toISOString(), status: "unpaid", priceIQD: PLAN_PRICES[order.plan], ...order };
  try {
    await mkdir(path.dirname(file), { recursive: true });
    await appendFile(file, JSON.stringify(saved) + "\n");
    res.status(201).json({ id: saved.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not save the order" });
  }
});

app.get("/api/orders", async (req, res) => {
  const want = Buffer.from(`Bearer ${process.env.ADMIN_TOKEN ?? ""}`);
  const got = Buffer.from(req.headers.authorization ?? "");
  if (!process.env.ADMIN_TOKEN || want.length !== got.length || !timingSafeEqual(want, got)) return void res.sendStatus(401);
  const lines = existsSync(file) ? (await readFile(file, "utf8")).trim().split("\n").filter(Boolean) : [];
  res.json(lines.map((line) => JSON.parse(line)));
});

const dist = path.join(here, "..", "dist");
if (existsSync(dist)) app.use(express.static(dist));

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`Sharray server on http://localhost:${port}`));
