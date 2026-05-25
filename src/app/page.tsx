import { CatalogSection } from "@/components/catalog-section";
import { Header } from "@/components/header";
import { OrderIntentProvider } from "@/components/order-intent-context";
import { OrderForm } from "@/components/order-form";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { listProducts, listWorks } from "@/lib/repository";

export default async function Home() {
  const [works, products] = await Promise.all([listWorks(), listProducts()]);

  return (
    <main>
      <Header />

      <section className="hero">
        <div className="hero-content">
          <div className="hero-slogan">La Cuisine Parisienne</div>
          <h1>Десерты высокой кухни <br />от Луи Бенуа</h1>
          <p className="hero-text">
            Французская классика в каждом десерте. Только натуральные ингредиенты и безупречный вкус.
          </p>
          <div className="hero-buttons">
            <a href="#order" className="btn-primary">Заказать десерт</a>
            <a href="#gallery" className="btn-secondary">Смотреть работы</a>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-image">
          <img src="/Луи.png" alt="Луи Бенуа" />
        </div>
        <div className="about-content">
          <div className="eyebrow">О кондитере</div>
          <h2>Луи Бенуа — французский кондитер в Москве</h2>
          <p>
            Я — Луи Бенуа, кондитер из Лиона. За моими плечами — годы работы в лучших ресторанах
            Парижа, Ниццы и Лиона. А теперь я здесь, в Москве, чтобы радовать вас своими десертами.
            Французские традиции, лучшие ингредиенты и немного магии — вот секрет моих десертов.
          </p>
          <a href="/about" className="btn-secondary">История Луи</a>
        </div>
      </section>

      <OrderIntentProvider>
        <section id="gallery" className="gallery-section">
          <PortfolioGallery works={works} />
        </section>

        <section id="catalog" className="catalog-section">
          <CatalogSection products={products} />
        </section>

        <section id="order" className="order-section">
          <OrderForm />
        </section>
      </OrderIntentProvider>

      <section id="reviews" className="reviews-section">
        <div className="reviews-header">
          <div className="eyebrow">Отзывы</div>
          <h2>Что говорят обо мне</h2>
        </div>
        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">«Луи — единственный человек на моей кухне, который никогда меня не подводил. Его десерты — это идеальный финал ужина. Француз — псих, но талантище!»</p>
            <div className="review-author">Виктор Баринов</div>
            <div className="review-position">Шеф-повар "Claude Monet"</div>
          </div>

          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">«Луи — настоящий друг. Когда шеф занят, именно Луи держит десертный цех. А его эклеры... я бы ел их каждый день! С-с-спасибо, шеф!»</p>
            <div className="review-author">Лёва Семёнов</div>
            <div className="review-position">Су-шеф "Claude Monet"</div>
          </div>

          <div className="review-card">
            <div className="review-stars">★★★★☆</div>
            <p className="review-text">«Луи — жёсткий, но справедливый. Однажды я случайно испортил его заготовки, думал, убьёт. А он просто сказал "Огузок, ты идиот" и показал, как делать правильно. С тех пор я уважаю французов.»</p>
            <div className="review-author">Огузок</div>
            <div className="review-position">Повар "Claude Monet"</div>
          </div>

          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">«Луи — единственный француз, которого я уважаю. Мы с Федей как-то подшутили над ним, спрятали его миндальную муку. Он так орал, что у меня до сих пор уши заложены. Но десерты у него божественные!»</p>
            <div className="review-author">Сеня</div>
            <div className="review-position">Повар-универсал</div>
          </div>

          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">«Знаете, за 30 лет в шоу-бизнесе я повидал много поваров. Но Луи... это нечто. Он может оскорбить тебя на французском, а через пять минут подать такой десерт, что ты готов простить всё. Именно поэтому я держу его в "Claude Monet".»</p>
            <div className="review-author">Дмитрий Нагиев</div>
            <div className="review-position">Владелец "Claude Monet"</div>
          </div>

          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">«Сначала я думала, что Луи — очередной капризный француз. А потом попробовала его лимонный тарт. Я признаю: Луи Бенуа — лучший кондитер Москвы. Но не говорите никому, что я это сказала.»</p>
            <div className="review-author">Елена Павловна</div>
            <div className="review-position">Директор Arcobaleno</div>
          </div>
        </div>
      </section>

      <section id="contacts" className="contacts-section">
        <div className="reviews-header">
          <div className="eyebrow">Контакты</div>
          <h2>Связаться с Луи</h2>
        </div>
        <div className="contacts-grid">
          <a href="mailto:louis@mail.ru" className="contact-card">
            <div className="contact-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7L12 14L2 7" />
              </svg>
            </div>
            <span>louis@mail.ru</span>
          </a>

          <a href="https://t.me/louis_benoit" target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 4.5L2.5 10.5L9 13.5L13.5 21L21.5 4.5Z" />
                <path d="M9 13.5L14 20L21.5 4.5" />
              </svg>
            </div>
            <span>@louis_benoit</span>
          </a>

          <a href="tel:+79991234567" className="contact-card">
            <div className="contact-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <span>+7 (999) 123-45-67</span>
          </a>

          <a href="https://yandex.ru/maps/?text=Москва, ул. Спиридоновка, 25/20" target="_blank" rel="noreferrer" className="contact-card">
            <div className="contact-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <span>Москва, ул. Спиридоновка, 25/20</span>
          </a>
        </div>
      </section>
    </main>
  );
}