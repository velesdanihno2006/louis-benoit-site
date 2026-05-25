import { Order, Product, Work } from "@/lib/types";

export const seedWorks: Work[] = [
  {
    id: "work-1",
    title: "Торт «Версаль»",
    category: "Торты",
    imageUrl: "/images/tort-versailles.jpg",
    description: "Французская классика: ванильные коржи, крем-чиз и свежая клубника.",
    height: 420
  },
  {
    id: "work-2",
    title: "Капкейки «Парижское утро»",
    category: "Капкейки",
    imageUrl: "/images/kapkeyki-paris.jpg",
    description: "Нежные капкейки с малиновым центром и кремом.",
    height: 340
  },
  {
    id: "work-3",
    title: "Эклеры «Benoît»",
    category: "Пирожные",
    imageUrl: "/images/ekler-benoit.jpg",
    description: "Классические французские эклеры с заварным кремом.",
    height: 380
  },
  {
    id: "work-4",
    title: "Десерт «Французский поцелуй»",
    category: "Десерты",
    imageUrl: "/images/desert-french-kiss.jpg",
    description: "Изысканный муссовый десерт в стаканчике.",
    height: 450
  },
  {
    id: "work-5",
    title: "Торт «Луи Special»",
    category: "Торты",
    imageUrl: "/images/tort-louis-special.jpg",
    description: "Фисташковый бисквит с клубникой. Визитная карточка шефа.",
    height: 360
  },
  {
    id: "work-6",
    title: "Макарон «Парижская мечта»",
    category: "Десерты",
    imageUrl: "/images/macaron-paris.jpg",
    description: "Французские макарон с ванильным и шоколадным кремом.",
    height: 410
  },
  {
    id: "work-7",
    title: "Пирожные «Опера»",
    category: "Пирожные",
    imageUrl: "/images/pirozhnoye-opera.jpg",
    description: "Тонкие кофейные слои с шоколадным ганашом.",
    height: 320
  },
  {
    id: "work-8",
    title: "Десерт «Лионский лимон»",
    category: "Десерты",
    imageUrl: "/images/desert-lyon-lemon.jpg",
    description: "Лимонный тарт с меренгой и хрустящей основой.",
    height: 390
  },
  {
    id: "work-9",
    title: "Торт «Шоколадная симфония»",
    category: "Торты",
    imageUrl: "/images/tort-chocolate.jpg",
    description: "Брауни-торт с шоколадным ганашом и ягодами.",
    height: 470
  },
  {
    id: "work-10",
    title: "Тарт Татен",
    category: "Пирожные",
    imageUrl: "/images/tart-tatin.jpg",
    description: "Знаменитый французский перевёрнутый яблочный пирог.",
    height: 350
  },
  {
    id: "work-11",
    title: "Крем-брюле",
    category: "Десерты",
    imageUrl: "/images/creme-brulee.jpg",
    description: "Нежный ванильный заварной крем с хрустящей карамельной корочкой.",
    height: 430
  },
  {
    id: "work-12",
    title: "Павлова «Империаль»",
    category: "Десерты",
    imageUrl: "/images/pavlova-imperial.jpg",
    description: "Хрустящее безе с маскарпоне и свежими ягодами.",
    height: 370
  }
];

export const seedProducts: Product[] = [
  {
    id: "product-1",
    name: "Торт «Версаль»",
    category: "Торты",
    price: 3200,
    weight: "1 кг",
    imageUrl: "/images/tort-versailles.jpg",
    description: "Авторский торт с ванильным бисквитом и крем-чизом."
  },
  {
    id: "product-2",
    name: "Торт «Луи Special»",
    category: "Торты",
    price: 5800,
    weight: "2 кг",
    imageUrl: "/images/tort-louis-special.jpg",
    description: "Фисташковый бисквит с клубникой."
  },
  {
    id: "product-3",
    name: "Капкейки «Парижское утро»",
    category: "Капкейки",
    price: 2000,
    weight: "12 шт",
    imageUrl: "/images/kapkeyki-paris.jpg",
    description: "Нежные капкейки с малиновым центром."
  },
  {
    id: "product-4",
    name: "Эклеры «Benoît»",
    category: "Пирожные",
    price: 1800,
    weight: "6 шт",
    imageUrl: "/images/ekler-benoit.jpg",
    description: "Классические эклеры с заварным кремом."
  },
  {
    id: "product-5",
    name: "Десерт «Французский поцелуй»",
    category: "Десерты на вынос",
    price: 300,
    weight: "1 шт",
    imageUrl: "/images/desert-french-kiss.jpg",
    description: "Муссовый десерт в стаканчике."
  },
  {
    id: "product-6",
    name: "Павлова «Империаль»",
    category: "Десерты на вынос",
    price: 1650,
    weight: "650 г",
    imageUrl: "/images/pavlova-imperial.jpg",
    description: "Хрупкое безе с ягодами и кремом."
  }
];

export const seedOrders: Order[] = [
  {
    id: "order-1",
    name: "Анна",
    phone: "+7 (999) 123-45-67",
    email: "anna@example.com",
    orderDetails: "Торт «Версаль» на день рождения",
    eventDate: "2026-05-20",
    status: "new",
    createdAt: "2026-05-01T10:00:00.000Z"
  },
  {
    id: "order-2",
    name: "Мария",
    phone: "+7 (921) 333-77-88",
    orderDetails: "Капкейки «Парижское утро», 24 шт",
    eventDate: "2026-05-28",
    status: "processed",
    createdAt: "2026-05-03T13:30:00.000Z"
  }
];