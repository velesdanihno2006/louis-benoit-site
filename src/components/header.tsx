"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#about", label: "ОБО МНЕ" },
  { href: "#gallery", label: "РАБОТЫ" },
  { href: "#catalog", label: "КАТАЛОГ" },
  { href: "#reviews", label: "ОТЗЫВЫ" },
  { href: "#contacts", label: "КОНТАКТЫ" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
    setOpen(false);
  };

  const scrollToOrder = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector("#order");
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo">
          ЛУИ БЕНУА <span>Pâtisserie</span>
        </div>
        <nav className={`nav ${open ? "nav-open" : ""}`}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="#order" className="nav-order-link" onClick={scrollToOrder}>
            ЗАКАЗАТЬ
          </Link>
        </nav>
      </div>
    </header>
  );
}