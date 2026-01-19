import "./ShopByGender.css";

import womenImg from "./assets/women.webp";
import menImg from "./assets/men.avif";
import kidsImg from "./assets/kid.avif";

export default function ShopByGender() {
  const items = [
    { title: "Women's Jewellery", img: womenImg },
    { title: "Men's Jewellery", img: menImg },
    { title: "Kid's Jewellery", img: kidsImg },
  ];

  return (
    <section className="gender-section">
      {/* Header */}
      <div className="gender-header">
        <h2>SHOP BY GENDER</h2>
        <p>Find Jewelry for Women, Men, and Kids</p>
      </div>

      {/* Cards */}
      <div className="gender-grid">
        {items.map((item, index) => (
          <div className="gender-card" key={index}>
            <img src={item.img} alt={item.title} />
            <span>{item.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
