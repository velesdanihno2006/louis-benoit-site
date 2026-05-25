import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "ЛУИ БЕНУА Pâtisserie | Французские десерты на заказ",
  description: "Авторские десерты от Луи Бенуа — французского кондитера из Лиона. Торты, капкейки, эклеры и муссовые десерты на заказ в Москве."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}