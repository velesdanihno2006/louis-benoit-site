"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  const handleBackToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    router.push("/#about");
    setTimeout(() => {
      const element = document.querySelector("#about");
      if (element) {
        const offset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <main>
      <section className="about-section" style={{ minHeight: "calc(100vh - 120px)", display: "flex", alignItems: "center" }}>
        <div className="about-image">
          <img src="/Луи.png" alt="Луи Бенуа" />
        </div>
        <div className="about-content">
          <div className="eyebrow">История Луи Бенуа</div>
          <h2>Как французский кондитер покорил Москву</h2>
          <p>
            Я родился и вырос в Лионе — столице французской гастрономии. С детства я впитывал любовь к вкусной еде,
            а десерты стали моей страстью. После работы в лучших ресторанах Парижа, Ниццы и Лиона, я получил
            предложение переехать в Москву и возглавить кондитерский цех ресторана "Claude Monet".
          </p>
          <p>
            Здесь я нашёл не только работу, но и друзей, и вдохновение для новых десертов. Французские традиции,
            лучшие ингредиенты и любовь к своему делу — вот что делает мои десерты особенными.
          </p>
          <Link href="/#about" onClick={handleBackToAbout} className="btn-secondary" style={{ display: "inline-flex", marginTop: "20px" }}>
            ← Назад к разделу "Обо мне"
          </Link>
        </div>
      </section>
    </main>
  );
}