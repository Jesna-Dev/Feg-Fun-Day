import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

export type StoredWish = { id: string; name: string; text: string; createdAt: number; token: string };

const FILE = path.join(process.cwd(), "data", "wishes.json");
const MAX_WISHES = 500;

// Serialise all read-modify-write cycles so concurrent requests can't clobber each other.
let queue: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => {});
  return run;
}

// Hosted Redis (Upstash, via Vercel Marketplace) when configured; local JSON file otherwise.
// Vercel has a read-only filesystem, so the file store only works in local development.
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
const KEY = "fegno:wishes";

async function redis(cmd: unknown[]) {
  const res = await fetch(REDIS_URL!, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  return (await res.json()).result;
}

async function read(): Promise<StoredWish[]> {
  if (REDIS_URL && REDIS_TOKEN) {
    const raw = await redis(["GET", KEY]);
    return raw ? JSON.parse(raw) : [];
  }
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

async function write(list: StoredWish[]) {
  if (REDIS_URL && REDIS_TOKEN) {
    await redis(["SET", KEY, JSON.stringify(list)]);
    return;
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2));
}

export const publicWish = ({ token: _t, ...w }: StoredWish) => w;

export const listWishes = () => read();

export function addWish(name: string, text: string) {
  return locked(async () => {
    const list = await read();
    const wish: StoredWish = { id: randomUUID(), name, text, createdAt: Date.now(), token: randomUUID() };
    await write([wish, ...list].slice(0, MAX_WISHES));
    return wish;
  });
}

export function removeWish(id: string, token: string) {
  return locked(async () => {
    const list = await read();
    const w = list.find((x) => x.id === id);
    if (!w) return "missing" as const;
    if (w.token !== token) return "forbidden" as const;
    await write(list.filter((x) => x.id !== id));
    return "ok" as const;
  });
}
