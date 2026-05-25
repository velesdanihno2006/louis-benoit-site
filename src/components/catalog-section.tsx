"use client";

import { useState } from "react";
import { useOrderIntent } from "@/components/order-intent-context";
import { Product, ProductCategory } from "@/lib/types";

const categories: Array<ProductCategory | "Все"> = [
  "Все",
  "Торты",
  "Капкейки",
  "Десерты на вынос"
];

export function CatalogSection({ products }: { products: Product[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("Все");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { addProductToCart, removeProductFromCart, cart } = useOrderIntent();

  const filteredProducts = activeCategory === "Все"
    ? products
    : products.filter((p) => p.category === activeCategory);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <>
      <div className="catalog-header">
        <div className="eyebrow">Каталог</div>
        <h2>Понятные цены и форматы для заказа</h2>
      </div>

      {/* Корзина (отображается если есть товары) */}
      {cart.length > 0 && (
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div className="cart-summary">
            <div className="cart-info">
              <span>📦 В корзине: {cartCount} товар(ов) на сумму {cartTotal.toLocaleString("ru-RU")} ₽</span>
              <button className="cart-clear" onClick={() => useOrderIntent().clearCart()}>Очистить</button>
            </div>
          </div>
        </div>
      )}

      <div className="chips">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {filteredProducts.map((product) => {
          const cartItem = cart.find(item => item.product.id === product.id);
          const quantity = cartItem?.quantity || 0;

          return (
            <div key={product.id} className="catalog-card">
              <img
                src={product.imageUrl}
                alt={product.name}
                onClick={() => setSelectedProduct(product)}
                style={{ cursor: "pointer" }}
              />
              <div className="catalog-content">
                <div className="catalog-meta">
                  <span>{product.category}</span>
                  <span>{product.weight}</span>
                </div>
                <h3 onClick={() => setSelectedProduct(product)} style={{ cursor: "pointer" }}>
                  {product.name}
                </h3>
                <div className="catalog-price">{product.price.toLocaleString("ru-RU")} ₽</div>
                <div className="catalog-actions">
                  {quantity > 0 && (
                    <button
                      className="cart-qty-btn"
                      onClick={() => removeProductFromCart(product.id)}
                    >
                      −
                    </button>
                  )}
                  <button
                    className="catalog-order-btn"
                    onClick={() => addProductToCart(product)}
                  >
                    {quantity > 0 ? `В корзине (${quantity})` : "В корзину"}
                  </button>
                  {quantity > 0 && (
                    <button
                      className="cart-qty-btn"
                      onClick={() => addProductToCart(product)}
                    >
                      +
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Модальное окно */}
      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>
            <img src={selectedProduct.imageUrl} alt={selectedProduct.name} className="modal-image" />
            <div className="modal-content">
              <div className="eyebrow">{selectedProduct.category}</div>
              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.description}</p>
              <div className="modal-price">{selectedProduct.price.toLocaleString("ru-RU")} ₽</div>
              <button
                className="modal-order-btn"
                onClick={() => {
                  addProductToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                Добавить в корзину
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}