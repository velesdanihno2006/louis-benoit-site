"use client";

import { FormEvent, useState } from "react";
import { Edit3, Plus, Save, Trash2, X } from "lucide-react";
import { Order, Product, Work } from "@/lib/types";

function toId(prefix: string) {
  return `${prefix}-${Date.now()}`;
}

const emptyWorkForm: Work = {
  id: "",
  title: "",
  category: "Торты",
  imageUrl: "",
  description: "",
  height: 380
};

const emptyProductForm: Product = {
  id: "",
  name: "",
  category: "Торты",
  price: 0,
  weight: "",
  imageUrl: "",
  description: ""
};

export function AdminDashboard({
  initialWorks,
  initialProducts,
  initialOrders
}: {
  initialWorks: Work[];
  initialProducts: Product[];
  initialOrders: Order[];
}) {
  const [works, setWorks] = useState(initialWorks);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [workForm, setWorkForm] = useState<Work>(emptyWorkForm);
  const [productForm, setProductForm] = useState<Product>(emptyProductForm);

  const saveWork = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = { ...workForm, id: workForm.id || toId("work") };
    const response = await fetch("/api/admin/works", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const saved = (await response.json()) as Work;
    setWorks((current) => [saved, ...current.filter((item) => item.id !== saved.id)]);
    setWorkForm(emptyWorkForm);
  };

  const removeWork = async (id: string) => {
    await fetch(`/api/admin/works/${id}`, { method: "DELETE" });
    setWorks((current) => current.filter((item) => item.id !== id));
  };

  const startEditingWork = (work: Work) => {
    setWorkForm(work);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const saveProduct = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = { ...productForm, id: productForm.id || toId("product") };
    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const saved = (await response.json()) as Product;
    setProducts((current) => [saved, ...current.filter((item) => item.id !== saved.id)]);
    setProductForm(emptyProductForm);
  };

  const startEditingProduct = (product: Product) => {
    setProductForm(product);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removeProduct = async (id: string) => {
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    setProducts((current) => current.filter((item) => item.id !== id));
  };

  const markProcessed = async (id: string) => {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "processed" })
    });
    setOrders((current) =>
      current.map((item) => (item.id === id ? { ...item, status: "processed" } : item))
    );
  };

  return (
    <div className="admin-layout">
      <section className="admin-section">
        <div className="admin-head">
          <div>
            <p className="eyebrow">Портфолио</p>
            <h2>Работы</h2>
          </div>
          <form action="/api/admin/logout" method="post">
            <button type="submit" className="ghost-button">
              Выйти
            </button>
          </form>
        </div>

        <form className="admin-form" onSubmit={saveWork}>
          <div className="admin-form-head">
            <strong>{workForm.id ? "Редактирование работы" : "Новая работа"}</strong>
            {workForm.id ? (
              <button type="button" className="inline-ghost-button" onClick={() => setWorkForm(emptyWorkForm)}>
                <X size={16} />
                <span>Сбросить</span>
              </button>
            ) : null}
          </div>
          <input
            value={workForm.title}
            onChange={(event) => setWorkForm((current) => ({ ...current, title: event.target.value }))}
            placeholder="Название десерта"
          />
          <select
            value={workForm.category}
            onChange={(event) =>
              setWorkForm((current) => ({ ...current, category: event.target.value as Work["category"] }))
            }
          >
            <option>Торты</option>
            <option>Капкейки</option>
            <option>Пирожные</option>
            <option>Десерты</option>
          </select>
          <input
            value={workForm.imageUrl}
            onChange={(event) => setWorkForm((current) => ({ ...current, imageUrl: event.target.value }))}
            placeholder="Ссылка на фото"
          />
          <textarea
            rows={4}
            value={workForm.description}
            onChange={(event) => setWorkForm((current) => ({ ...current, description: event.target.value }))}
            placeholder="Описание"
          />
          <input
            type="number"
            value={workForm.height}
            onChange={(event) =>
              setWorkForm((current) => ({ ...current, height: Number(event.target.value || 380) }))
            }
            placeholder="Высота карточки"
          />
          <button type="submit" className="primary-button admin-submit-button">
            {workForm.id ? <Save size={16} /> : <Plus size={16} />}
            <span>{workForm.id ? "Обновить работу" : "Добавить работу"}</span>
          </button>
        </form>

        <div className="admin-list">
          {works.map((work) => (
            <article key={work.id} className="admin-item">
              <div>
                <strong>{work.title}</strong>
                <p>{work.category}</p>
              </div>
              <div className="admin-actions">
                <button type="button" className="icon-text-button" onClick={() => startEditingWork(work)}>
                  <Edit3 size={16} />
                  <span>Редактировать</span>
                </button>
                <button type="button" className="icon-text-button danger" onClick={() => removeWork(work.id)}>
                  <Trash2 size={16} />
                  <span>Удалить</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-head">
          <div>
            <p className="eyebrow">Каталог</p>
            <h2>Товары и цены</h2>
          </div>
        </div>

        <form className="admin-form" onSubmit={saveProduct}>
          <div className="admin-form-head">
            <strong>{productForm.id ? "Редактирование товара" : "Новый товар"}</strong>
            {productForm.id ? (
              <button type="button" className="inline-ghost-button" onClick={() => setProductForm(emptyProductForm)}>
                <X size={16} />
                <span>Сбросить</span>
              </button>
            ) : null}
          </div>
          <input
            value={productForm.name}
            onChange={(event) => setProductForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Название позиции"
          />
          <select
            value={productForm.category}
            onChange={(event) =>
              setProductForm((current) => ({ ...current, category: event.target.value as Product["category"] }))
            }
          >
            <option>Торты</option>
            <option>Капкейки</option>
            <option>Десерты на вынос</option>
          </select>
          <input
            value={productForm.weight}
            onChange={(event) => setProductForm((current) => ({ ...current, weight: event.target.value }))}
            placeholder="Вес / размер"
          />
          <input
            type="number"
            value={productForm.price}
            onChange={(event) => setProductForm((current) => ({ ...current, price: Number(event.target.value || 0) }))}
            placeholder="Цена"
          />
          <input
            value={productForm.imageUrl}
            onChange={(event) => setProductForm((current) => ({ ...current, imageUrl: event.target.value }))}
            placeholder="Ссылка на фото"
          />
          <textarea
            rows={4}
            value={productForm.description}
            onChange={(event) => setProductForm((current) => ({ ...current, description: event.target.value }))}
            placeholder="Описание"
          />
          <button type="submit" className="primary-button admin-submit-button">
            {productForm.id ? <Save size={16} /> : <Plus size={16} />}
            <span>{productForm.id ? "Обновить товар" : "Добавить товар"}</span>
          </button>
        </form>

        <div className="admin-list">
          {products.map((product) => (
            <article key={product.id} className="admin-item">
              <div>
                <strong>{product.name}</strong>
                <p>
                  {product.category} • {product.price.toLocaleString("ru-RU")} ₽
                </p>
              </div>
              <div className="admin-actions">
                <button type="button" className="icon-text-button" onClick={() => startEditingProduct(product)}>
                  <Edit3 size={16} />
                  <span>Редактировать</span>
                </button>
                <button type="button" className="icon-text-button danger" onClick={() => removeProduct(product.id)}>
                  <Trash2 size={16} />
                  <span>Удалить</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-head">
          <div>
            <p className="eyebrow">Заказы</p>
            <h2>Заявки с сайта</h2>
          </div>
        </div>

        <div className="admin-list">
          {orders.map((order) => (
            <article key={order.id} className="admin-item admin-item-column">
              <div>
                <strong>{order.email || order.name}</strong>
                {order.email ? <p>{order.name}</p> : null}
                <p>{order.phone}</p>
                <p>{order.orderDetails}</p>
              </div>
              <div className="order-actions">
                <span className={order.status === "processed" ? "status-tag processed" : "status-tag"}>
                  {order.status === "processed" ? "Обработано" : "Новый"}
                </span>
                {order.status === "new" ? (
                  <button type="button" className="ghost-button" onClick={() => markProcessed(order.id)}>
                    Отметить как обработано
                  </button>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
