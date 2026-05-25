import { Order } from "@/lib/types";

export async function notifyAboutOrder(order: Order) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return { delivered: false, reason: "Telegram not configured" };
  }

  const text = [
    "Новый заказ на сайте кондитера",
    `Имя: ${order.name}`,
    `Телефон: ${order.phone}`,
    order.email ? `Email: ${order.email}` : null,
    `Заказ: ${order.orderDetails}`,
    order.eventDate ? `Дата события: ${order.eventDate}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text
    })
  });

  return { delivered: response.ok, reason: response.ok ? undefined : "Telegram API error" };
}
