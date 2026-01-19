import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { FaPhone } from "react-icons/fa"
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT SECTION */}
        <div className="footer-left">
          <h2 className="brand">Suri Ornament House</h2>

          <p className="footer-text">
            Visit our store to explore premium gold & diamond jewellery crafted
            with elegance and trust.
          </p>

          {/* GOOGLE MAP */}
          <div className="map-box">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3386.7290586624813!2d75.7080349754897!3d31.91395817403614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b9ffce48976fb%3A0x53d57b760faff288!2sSuri%20Ornament%20House!5e0!3m2!1sen!2sin!4v1766842241346!5m2!1sen!2sin"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Store Location"
            />

          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="footer-right">
          <h3>Contact Us</h3>

          <p className="contact-item">
            📞 Phone Number
            <span>8568823001</span>
          </p>

          <p className="contact-item">
            💬 Chat on WhatsApp
            <span>8568823002</span>
          </p>

          {/* SOCIAL ICONS */}
          <div className="social-icons">
            <a href="https://www.facebook.com/suriornament/" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="https://www.instagram.com/suriornamenthouse/" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/918568823002"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.justdial.com/Hoshiarpur/Suri-Ornament-House-Nangal-Bihalan/9999P1882-1882-170603195130-V4W8_BZDET"
              target="_blank"
              rel="noreferrer"
              aria-label="Justdial"
            >
              <FaPhone />
            </a>
          </div>

        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        © 2025 Suri Company Limited. All Rights Reserved.
      </div>
    </footer>
  );
}
