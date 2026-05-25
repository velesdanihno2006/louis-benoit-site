import { seedOrders, seedProducts, seedWorks } from "@/lib/seed-data";
import { Order, Product, Work } from "@/lib/types";

declare global {
  var pastryMockDb:
    | {
        works: Work[];
        products: Product[];
        orders: Order[];
      }
    | undefined;
}

const state = globalThis.pastryMockDb ?? {
  works: [...seedWorks],
  products: [...seedProducts],
  orders: [...seedOrders]
};

globalThis.pastryMockDb = state;

export const mockDb = state;
