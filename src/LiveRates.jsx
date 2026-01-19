import { useEffect, useState } from "react";
import "./LiveRates.css";

export default function LiveRates() {
  const [show, setShow] = useState(false);
  const [rates, setRates] = useState({
    gold24k: null,
    gold22k: null,
    silver: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "goldapi-3a2k9smjoaquub-io";
  const OUNCE_TO_GRAM = 31.1035;

  const fetchRates = async () => {
    setLoading(true);
    setError(null);

    try {
      const headers = {
        "x-access-token": API_KEY,
        "Content-Type": "application/json",
      };

      // Fetch Gold
      const goldRes = await fetch(
        "https://www.goldapi.io/api/XAU/INR",
        { headers }
      );
      const goldData = await goldRes.json();

      // Fetch Silver
      const silverRes = await fetch(
        "https://www.goldapi.io/api/XAG/INR",
        { headers }
      );
      const silverData = await silverRes.json();

      // Convert ounce → gram
      const gold24k = goldData.price / OUNCE_TO_GRAM;
      const gold22k = gold24k * 0.916;
      const silver = silverData.price / OUNCE_TO_GRAM;

      setRates({
        gold24k: gold24k.toFixed(2),
        gold22k: gold22k.toFixed(2),
        silver: silver.toFixed(2),
      });

    } catch (err) {
      setError("Unable to fetch live rates. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (show) {
      fetchRates();
    }
  }, [show]);

  return (
    <>
      {/* Floating LIVE Button */}
      <button className="live-fab" onClick={() => setShow(true)}>
        LIVE
      </button>

      {/* Modal */}
      {show && (
        <div className="live-overlay" onClick={() => setShow(false)}>
          <div
            className="live-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Live Gold & Silver Rates</h3>

            {loading && <p className="status">Fetching latest rates…</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
              <>
                <div className="rate-row">
                  <span>Gold 24K (₹ / gram)</span>
                  <strong>₹ {rates.gold24k}</strong>
                </div>

                <div className="rate-row">
                  <span>Gold 22K (₹ / gram)</span>
                  <strong>₹ {rates.gold22k}</strong>
                </div>

                <div className="rate-row">
                  <span>Silver (₹ / gram)</span>
                  <strong>₹ {rates.silver}</strong>
                </div>
              </>
            )}

            <button className="close-btn" onClick={() => setShow(false)}>
              Close
            </button>

            <p className="note">
              *Rates are indicative and may vary by city & making charges.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
