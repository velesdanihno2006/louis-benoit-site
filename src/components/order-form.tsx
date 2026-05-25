"use client";

import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { useOrderIntent } from "@/components/order-intent-context";

type FormState = {
  name: string;
  phone: string;
  email: string;
  orderDetails: string;
  eventDate: string;
  referenceImage: string;
};

const initialState: FormState = {
  name: "",
  phone: "",
  email: "",
  orderDetails: "",
  eventDate: "",
  referenceImage: ""
};

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
  const normalized = digits.startsWith("7") ? digits : `7${digits}`;
  let result = "+7";
  if (normalized.length > 1) result += ` (${normalized.slice(1, 4)}`;
  if (normalized.length >= 5) result += `) ${normalized.slice(4, 7)}`;
  if (normalized.length >= 8) result += `-${normalized.slice(7, 9)}`;
  if (normalized.length >= 10) result += `-${normalized.slice(9, 11)}`;
  return result;
}

function toBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function OrderForm() {
  const { reference, cart, clearCart, getCartSummary, setReferenceFromUpload, clearReference } = useOrderIntent();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  const handleChange = (field: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = field === "phone" ? formatPhone(event.target.value) : event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Файл слишком большой. Максимум 5 МБ");
      return;
    }
    const base64 = await toBase64(file);
    setReferenceFromUpload({
      imageUrl: base64,
      title: file.name,
      source: "upload"
    });
    setForm((current) => ({ ...current, referenceImage: base64 }));
  };

  const handleRemoveReference = () => {
    clearReference();
    setForm((current) => ({ ...current, referenceImage: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    
    if (!form.name.trim()) nextErrors.name = "Укажите имя (хотя бы 2 буквы)";
    else if (form.name.trim().length < 2) nextErrors.name = "Имя должно содержать хотя бы 2 буквы";
    
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 11) nextErrors.phone = "Введите телефон полностью (11 цифр)";
    else if (phoneDigits.length > 11) nextErrors.phone = "Телефон слишком длинный";
    
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Введите корректный email (например, name@mail.ru)";
    }
    
    if (!form.orderDetails.trim()) nextErrors.orderDetails = "Опишите заказ (что хотите, на сколько гостей)";
    else if (form.orderDetails.trim().length < 10) nextErrors.orderDetails = "Опишите заказ подробнее (минимум 10 символов)";
    
    // Проверка даты: год не может быть слишком далёким
    if (form.eventDate) {
      const year = new Date(form.eventDate).getFullYear();
      const currentYear = new Date().getFullYear();
      if (year > currentYear + 10) {
        nextErrors.eventDate = "Год не может быть больше текущего более чем на 10 лет";
      }
      if (year < currentYear - 1) {
        nextErrors.eventDate = "Дата не может быть в прошлом (кроме завтрашнего дня)";
      }
    }
    
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccess("");
    if (!validate()) return;
    setSubmitting(true);
    try {
      const cartSummary = getCartSummary();
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          referenceImage: reference?.imageUrl ?? "",
          referenceLabel: reference?.title ?? "",
          cartSummary: cartSummary,
          selectedProduct: cartSummary || form.orderDetails
        })
      });
      if (!response.ok) throw new Error("Request failed");
      setForm(initialState);
      clearCart();
      clearReference();
      setErrors({});
      setSuccess("Спасибо! Я свяжусь с вами в ближайшее время");
    } catch {
      setSuccess("Не удалось отправить заявку. Попробуйте еще раз.");
    } finally {
      setSubmitting(false);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="order-container">
      <div className="reviews-header">
        <div className="eyebrow">Заказ</div>
        <h2>Оставьте заявку, и я свяжусь с вами</h2>
      </div>

      <form className="order-form" onSubmit={handleSubmit}>
        {cart.length > 0 && (
          <div className="full-width cart-summary-form">
            <div className="eyebrow" style={{ marginBottom: "10px" }}>Ваш заказ</div>
            {cart.map((item) => (
              <div key={item.product.id} className="cart-item">
                <span>{item.product.name} x{item.quantity}</span>
                <span>{(item.product.price * item.quantity).toLocaleString("ru-RU")} ₽</span>
              </div>
            ))}
            <div className="cart-total">
              <strong>Итого: {cartTotal.toLocaleString("ru-RU")} ₽</strong>
            </div>
          </div>
        )}

        {reference && (
          <div className="full-width" style={{ background: "rgba(212,175,55,0.1)", padding: "15px", borderRadius: "16px", marginBottom: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong style={{ color: "var(--gold)" }}>Референс:</strong> {reference.title}
                <p style={{ fontSize: "0.8rem", marginTop: "5px" }}>{reference.source === "gallery" ? "Из портфолио" : "Загружен"}</p>
              </div>
              <button type="button" onClick={handleRemoveReference} style={{ background: "none", border: "none", color: "var(--gold)", cursor: "pointer", fontSize: "1.2rem" }}>✕</button>
            </div>
          </div>
        )}

        <div>
          <label>Имя *</label>
          <input value={form.name} onChange={handleChange("name")} placeholder="Как к вам обращаться" />
          {errors.name && <div className="field-error">{errors.name}</div>}
        </div>

        <div>
          <label>Телефон *</label>
          <input value={form.phone} onChange={handleChange("phone")} placeholder="+7 (___) ___-__-__" />
          {errors.phone && <div className="field-error">{errors.phone}</div>}
        </div>

        <div>
          <label>Email</label>
          <input type="email" value={form.email} onChange={handleChange("email")} placeholder="Если удобно получить ответ на почту" />
          {errors.email && <div className="field-error">{errors.email}</div>}
        </div>

        <div>
          <label>Дата события</label>
          <input 
            type="date" 
            min={minDate} 
            value={form.eventDate} 
            onChange={handleChange("eventDate")}
          />
          {errors.eventDate && <div className="field-error">{errors.eventDate}</div>}
        </div>

        <div className="full-width">
          <label>Что хотите заказать? *</label>
          <textarea rows={4} value={form.orderDetails} onChange={handleChange("orderDetails")} placeholder="Например: торт на 12 гостей, фисташка-малина, минималистичный декор" />
          {errors.orderDetails && <div className="field-error">{errors.orderDetails}</div>}
        </div>

        <div className="full-width">
          <label>Референс (фото-пример)</label>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
          <button type="button" className="file-button" onClick={() => fileInputRef.current?.click()}>
            Выберите файл с фото
          </button>
          {!reference && <div className="file-hint">JPG, PNG до 5 МБ</div>}
        </div>

        <button type="submit" className="full-width btn-primary submit-button" disabled={submitting} style={{ width: "100%" }}>
          {submitting ? "Отправляю..." : `Отправить заявку ${cart.length > 0 ? `(${cartCount} товаров)` : ""}`}
        </button>

        {success && <div className="form-message full-width">{success}</div>}
      </form>
    </div>
  );
}