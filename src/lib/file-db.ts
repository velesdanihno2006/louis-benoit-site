import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { seedOrders, seedProducts, seedWorks } from "@/lib/seed-data";
import { Order, Product, Work } from "@/lib/types";

type LocalDb = {
  works: Work[];
  products: Product[];
  orders: Order[];
};

const dataDirectory = path.join(process.cwd(), "data");

const fileMap: Record<keyof LocalDb, string> = {
  works: "works.json",
  products: "products.json",
  orders: "orders.json"
};

const seeds: LocalDb = {
  works: seedWorks,
  products: seedProducts,
  orders: seedOrders
};

async function ensureDirectory() {
  await mkdir(dataDirectory, { recursive: true });
}

async function ensureFile<K extends keyof LocalDb>(key: K) {
  await ensureDirectory();
  const fullPath = path.join(dataDirectory, fileMap[key]);

  try {
    await readFile(fullPath, "utf-8");
  } catch {
    await writeFile(fullPath, JSON.stringify(seeds[key], null, 2), "utf-8");
  }

  return fullPath;
}

export async function readCollection<K extends keyof LocalDb>(key: K): Promise<LocalDb[K]> {
  const fullPath = await ensureFile(key);
  const raw = await readFile(fullPath, "utf-8");
  return JSON.parse(raw) as LocalDb[K];
}

export async function writeCollection<K extends keyof LocalDb>(key: K, value: LocalDb[K]) {
  const fullPath = await ensureFile(key);
  await writeFile(fullPath, JSON.stringify(value, null, 2), "utf-8");
}
