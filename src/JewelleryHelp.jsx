import "./JewelleryHelp.css";

import modelImg from "./assets/model.avif";
import necklaceImg from "./assets/necklace.avif";

export default function JewelleryHelp() {
  return (
    <section className="help-section">
      <div className="help-container">

        {/* Image Stack */}
        <div className="help-images">
          <div className="image-card image-left">
            <img src={modelImg} alt="Model Jewellery" />
          </div>

          <div className="image-card image-right">
            <img src={necklaceImg} alt="Necklace Jewellery" />
          </div>
        </div>

        {/* Content */}
        <div className="help-content">
          <h2>Need help in choosing the best Jewellery?</h2>

          <p>
            Joyalukkas is a premium shopping destination for gold and diamond
            jewellery dedicated to embellishing your everyday moments and
            milestones with elegance.
          </p>

          <div className="help-buttons">
            <button className="btn-primary">Store Locator</button>
            <button className="btn-outline">Request Call Back</button>
          </div>
        </div>

      </div>
    </section>
  );
}
