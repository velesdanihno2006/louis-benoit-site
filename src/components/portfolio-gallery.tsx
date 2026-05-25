"use client";

import { useMemo, useState } from "react";
import { useOrderIntent } from "@/components/order-intent-context";
import { Work, WorkCategory } from "@/lib/types";

const categories: Array<WorkCategory | "Все"> = [
  "Все",
  "Торты",
  "Капкейки",
  "Пирожные",
  "Десерты"
];

export function PortfolioGallery({ works }: { works: Work[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("Все");
  const [selectedWork, setSelectedWork] = useState<Work | null>(null);
  const { setReferenceFromWork } = useOrderIntent();

  const filteredWorks = useMemo(() => {
    if (activeCategory === "Все") return works;
    return works.filter((work) => work.category === activeCategory);
  }, [activeCategory, works]);

  return (
    <>
      <div className="gallery-header">
        <div className="eyebrow">Портфолио</div>
        <h2>Работы, в которых важны вкус, ритм и легкость</h2>
      </div>

      <div className="chips">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={category === activeCategory ? "chip active" : "chip"}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredWorks.map((work) => (
          <button
            key={work.id}
            type="button"
            className="gallery-card"
            onClick={() => setSelectedWork(work)}
          >
            <img src={work.imageUrl} alt={work.title} />
            <div className="gallery-card-info">
              <h3>{work.title}</h3>
              <p>{work.category}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedWork && (
        <div className="modal-backdrop" onClick={() => setSelectedWork(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedWork(null)}>✕</button>
            <img src={selectedWork.imageUrl} alt={selectedWork.title} className="modal-image" />
            <div className="modal-content">
              <div className="eyebrow">{selectedWork.category}</div>
              <h3>{selectedWork.title}</h3>
              <p>{selectedWork.description}</p>
              <button
                className="modal-order-btn"
                onClick={() => {
                  setReferenceFromWork(selectedWork);
                  setSelectedWork(null);
                  document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Заказать такой же
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}