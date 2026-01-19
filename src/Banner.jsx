import { useEffect, useState } from "react";
import "./Banner.css";

const banners = [
    "/banners/banner1.webp",
    "/banners/banner2.webp",
    "/banners/banner3.avif",
];

function Banner() {
    const [index, setIndex] = useState(0);

    // Auto slide every 4 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % banners.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const prevSlide = () => {
        setIndex(index === 0 ? banners.length - 1 : index - 1);
    };

    const nextSlide = () => {
        setIndex((index + 1) % banners.length);
    };

    return (
        <div className="banner-container">

            {/* Slides */}
            <div
                className="banner-slider"
                style={{ transform: `translateX(-${index * 100}%)` }}
            >
                {banners.map((img, i) => (
                    <img key={i} src={img} alt={`banner-${i}`} />
                ))}
            </div>

            {/* Navigation Arrows */}
            <button className="nav left" onClick={prevSlide}>❮</button>
            <button className="nav right" onClick={nextSlide}>❯</button>

            {/* Dots */}
            <div className="dots">
                {banners.map((_, i) => (
                    <span
                        key={i}
                        className={index === i ? "dot active" : "dot"}
                        onClick={() => setIndex(i)}
                    ></span>
                ))}
            </div>

        </div>
    );
}

export default Banner;
