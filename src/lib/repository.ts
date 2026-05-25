import { db, isFirebaseConfigured } from "@/lib/firebase";
import { readCollection, writeCollection } from "@/lib/file-db";
import { Order, OrderPayload, OrderStatus, Product, Work } from "@/lib/types";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc
} from "firebase/firestore";

function serializeOrder(order: Omit<Order, "id">, id: string): Order {
  return { id, ...order };
}

export async function listWorks() {
  if (!isFirebaseConfigured || !db) {
    return readCollection("works");
  }

  const snapshot = await getDocs(collection(db, "works"));
  return snapshot.docs.map((item) => item.data() as Work);
}

export async function listProducts() {
  if (!isFirebaseConfigured || !db) {
    return readCollection("products");
  }

  const snapshot = await getDocs(collection(db, "products"));
  return snapshot.docs.map((item) => item.data() as Product);
}

export async function listOrders() {
  if (!isFirebaseConfigured || !db) {
    const orders = await readCollection("orders");
    return [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  const snapshot = await getDocs(query(collection(db, "orders"), orderBy("createdAt", "desc")));
  return snapshot.docs.map((item) => item.data() as Order);
}

export async function createOrder(payload: OrderPayload) {
  const order: Omit<Order, "id"> = {
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
    orderDetails: [
      payload.selectedProduct ? `Товар: ${payload.selectedProduct}` : null,
      payload.orderDetails,
      payload.referenceImage
        ? `Референс: ${payload.referenceLabel ?? "прикреплен"}${payload.referenceImage.startsWith("data:") ? "" : ` (${payload.referenceImage})`}`
        : null
    ]
      .filter(Boolean)
      .join("\n"),
    eventDate: payload.eventDate,
    status: "new",
    createdAt: new Date().toISOString()
  };

  if (!isFirebaseConfigured || !db) {
    const id = `order-${Date.now()}`;
    const newOrder = serializeOrder(order, id);
    const orders = await readCollection("orders");
    orders.unshift(newOrder);
    await writeCollection("orders", orders);
    return newOrder;
  }

  const ref = await addDoc(collection(db, "orders"), order);
  const created = serializeOrder(order, ref.id);
  await setDoc(doc(db, "orders", ref.id), created);
  return created;
}

export async function upsertWork(work: Work) {
  if (!isFirebaseConfigured || !db) {
    const works = await readCollection("works");
    const index = works.findIndex((item) => item.id === work.id);
    if (index >= 0) {
      works[index] = work;
    } else {
      works.unshift(work);
    }
    await writeCollection("works", works);
    return work;
  }

  await setDoc(doc(db, "works", work.id), work);
  return work;
}

export async function deleteWork(id: string) {
  if (!isFirebaseConfigured || !db) {
    const works = await readCollection("works");
    await writeCollection(
      "works",
      works.filter((item) => item.id !== id)
    );
    return;
  }

  await deleteDoc(doc(db, "works", id));
}

export async function upsertProduct(product: Product) {
  if (!isFirebaseConfigured || !db) {
    const products = await readCollection("products");
    const index = products.findIndex((item) => item.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.unshift(product);
    }
    await writeCollection("products", products);
    return product;
  }

  await setDoc(doc(db, "products", product.id), product);
  return product;
}

export async function deleteProduct(id: string) {
  if (!isFirebaseConfigured || !db) {
    const products = await readCollection("products");
    await writeCollection(
      "products",
      products.filter((item) => item.id !== id)
    );
    return;
  }

  await deleteDoc(doc(db, "products", id));
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (!isFirebaseConfigured || !db) {
    const orders = await readCollection("orders");
    const index = orders.findIndex((item) => item.id === id);
    if (index >= 0) {
      orders[index] = { ...orders[index], status };
      await writeCollection("orders", orders);
      return orders[index];
    }
    return null;
  }

  await updateDoc(doc(db, "orders", id), { status });
  return null;
}
