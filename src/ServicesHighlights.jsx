import "./ServiceHighlights.css";

export default function ServiceHighlights() {
  const items = [
    {
      icon: "fa-truck-fast",
      title: "Free Shipping",
      desc: "Get 100% Free Shipping",
    },
    {
      icon: "fa-rotate",
      title: "Easy Exchange",
      desc: "Exchange your old designs anytime",
    },
    {
      icon: "fa-certificate",
      title: "Certified Jewellery",
      desc: "100% Certified Jewellery",
    },
    {
      icon: "fa-handshake",
      title: "Lifetime Product Service",
      desc: "Keep your jewellery in its best shape",
    },
    {
      icon: "fa-rotate-left",
      title: "14 Days Return",
      desc: "14 Days Hassle-Free Returns",
    },
  ];

  return (
    <section className="service-bar">
      {items.map((item, index) => (
        <div className="service-item" key={index}>
          <i className={`fa-solid ${item.icon}`}></i>
          <h4>{item.title}</h4>
          <p>{item.desc}</p>
        </div>
      ))}
    </section>
  );
}
