import "./CustomizeJewellery.css";

import showroomImg from "./assets/showroom.avif";
import piercingImg from "./assets/piercing.avif";
import diamond from "./assets/diamond.png";

export default function CustomizeJewellery() {
    return (
        <section className="customize-section">
            <div className="customize-header">
                <img src={diamond} alt="diamond" className="unique-icon" />
                <h2>CUSTOMIZE JEWELLERY AT OUR STORE</h2>
                <p>
                    Get in touch with us for a complete jewellery shopping experience!
                </p>
            </div>

            <div className="customize-grid">
                {/* Left Card */}
                <div
                    className="custom-card left-card"
                    style={{ backgroundImage: `url(${showroomImg})` }}
                >
                </div>

                {/* Right Card */}
                <div
                    className="custom-card right-card"
                    style={{ backgroundImage: `url(${piercingImg})` }}
                >
                </div>
            </div>
        </section>
    );
}
