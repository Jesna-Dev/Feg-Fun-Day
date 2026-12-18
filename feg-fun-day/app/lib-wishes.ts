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

async function read(): Promise<StoredWish[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

async function write(list: StoredWish[]) {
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
