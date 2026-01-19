import "./Collections.css";
import { useState } from "react";

const collections = [
  { img: "/Collections/collection1.webp" },
  { img: "/Collections/collection2.webp" },
  { img: "/Collections/collection3.webp" },
  { img: "/Collections/collection4.webp" },
  { img: "/Collections/collection5.avif" },
];

export default function Collections() {
  const [index, setIndex] = useState(1);

  const next = () => {
    setIndex((prev) => (prev + 1) % collections.length);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? collections.length - 1 : prev - 1
    );
  };

  return (
    <section className="collections-section">
      {/* STATIC HEADER (will not shake) */}
      <div className="collections-header">
        <h2>COLLECTIONS</h2>
        <p>Find your style. Explore our diverse collections!</p>
      </div>

      {/* SLIDER ONLY */}
      <div className="collections-wrapper">
        <button className="arrow left" onClick={next}>‹</button>

        <div className="collections-track">
          {collections.map((item, i) => {
            const position =
              i === index
                ? "active"
                : i === (index + 1) % collections.length
                ? "right"
                : i === (index - 1 + collections.length) % collections.length
                ? "left"
                : "hidden";

            return (
              <div key={i} className={`collection-card ${position}`}>
                <img src={item.img} alt="collection" />
              </div>
            );
          })}
        </div>

        <button className="arrow right" onClick={prev}>›</button>
      </div>
    </section>
  );
}
