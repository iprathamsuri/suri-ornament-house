import './ShopByCategory.css';

const categories = [
    { name: "Jewellery Sets", img: "/categories/jewellery-sets.jpg" },
    { name: "Pendants", img: "/categories/pendent.webp" },
    { name: "Rings", img: "/categories/ring.jpg" },
    { name: "Earrings", img: "/categories/earrings.jpg" },
    { name: "Bangles", img: "/categories/bangles.webp" },
    { name: "Mangalsutra", img: "/categories/mangalsutra.webp" },
];

export default function ShopByCategory() {
    return (
        <section className="category-section">
            <h2 className="category-title">SHOP BY CATEGORY</h2>
            <p className="category-subtitle">
                Explore our diverse selections. Find your style
            </p>

            <div className="category-grid">
                {categories.map((cat, index) => (
                    <div className="category-card" key={index}>
                        <img src={cat.img} alt={cat.name} />
                        <h3>{cat.name}</h3>
                    </div>
                ))}
            </div>

            <button className="view-all-btn">View All Categories</button>
        </section>
    );
}
