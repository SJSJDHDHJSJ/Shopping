import "./SaleBanner.css";
import model5 from "../assets/images/model5.jpg";

function SaleBanner() {
  return (
    <section className="sale-banner-section">
      <div className="sale-banner-container">
        <div className="sale-image-part">
          <img src={model5} alt="Winter Model" />
        </div>

        <div className="sale-text-part">
          <p className="sale-event-label">SALE EVENT</p>
          <h2>
            Winter Product
            <br />
            Limited Offer-$25
          </h2>
          <p className="sale-date">until 12/12/26, use code WESTERN at checkout</p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
      </div>
    </section>
  );
}

export default SaleBanner;
