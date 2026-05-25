"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { Product, Work } from "@/lib/types";

type CartItem = {
  product: Product;
  quantity: number;
};

type ReferenceAttachment = {
  imageUrl: string;
  title: string;
  source: "gallery" | "upload";
};

type OrderIntentContextValue = {
  reference: ReferenceAttachment | null;
  cart: CartItem[];
  addProductToCart: (product: Product) => void;
  removeProductFromCart: (productId: string) => void;
  clearCart: () => void;
  setReferenceFromWork: (work: Work) => void;
  setReferenceFromUpload: (payload: ReferenceAttachment) => void;
  clearReference: () => void;
  getCartSummary: () => string;
};

const OrderIntentContext = createContext<OrderIntentContextValue | null>(null);

export function OrderIntentProvider({ children }: { children: React.ReactNode }) {
  const [reference, setReference] = useState<ReferenceAttachment | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addProductToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeProductFromCart = (productId: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === productId);
      if (existing && existing.quantity === 1) {
        return prev.filter((item) => item.product.id !== productId);
      }
      return prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const clearCart = () => setCart([]);

  const getCartSummary = () => {
    if (cart.length === 0) return "";
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const items = cart.map(item => `${item.product.name} x${item.quantity}`).join(", ");
    return `Корзина: ${items} | Итого: ${total.toLocaleString("ru-RU")} ₽`;
  };

  const value = useMemo<OrderIntentContextValue>(
    () => ({
      reference,
      cart,
      addProductToCart,
      removeProductFromCart,
      clearCart,
      getCartSummary,
      setReferenceFromWork: (work) =>
        setReference({
          imageUrl: work.imageUrl,
          title: work.title,
          source: "gallery"
        }),
      setReferenceFromUpload: (payload) => setReference(payload),
      clearReference: () => setReference(null)
    }),
    [cart, reference]
  );

  return <OrderIntentContext.Provider value={value}>{children}</OrderIntentContext.Provider>;
}

export function useOrderIntent() {
  const context = useContext(OrderIntentContext);
  if (!context) {
    throw new Error("useOrderIntent must be used within OrderIntentProvider");
  }
  return context;
}