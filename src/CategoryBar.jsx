import "./CategoryBar.css";

function CategoryBar() {
  const categories = [
    { name: "All Jewellery", icon: "fa-gem" },
    { name: "Gold", icon: "fa-coins" },
    { name: "Diamond", icon: "fa-diamond" },
    { name: "Silver", icon: "fa-circle" },
    { name: "Earrings", icon: "fa-ear-listen" },
    { name: "Rings", icon: "fa-ring" },
    { name: "Daily Wear", icon: "fa-calendar-day" },
    { name: "Wedding", icon: "fa-heart" },
    { name: "Gift", icon: "fa-gift" },
  ];

  return (
    <div className="category-bar">
      {categories.map((item, index) => (
        <div className="category-item" key={index}>
          <i className={`fa-solid ${item.icon}`}></i>
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
}

export default CategoryBar;
