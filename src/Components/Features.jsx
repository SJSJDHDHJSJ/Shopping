import "./Features.css";

function Features() {
  return (
    <section className="features-section">
      <div className="features-grid">
        <div className="feature-item">
          <div className="feature-icon">
            <i className="fa-solid fa-truck-fast"></i>
          </div>
          <h3>FREE SHIPPING</h3>
          <span className="feature-plus">+</span>
          <p>Enjoy free shipping on all orders - no minimum purchase required.</p>
        </div>

        <div className="feature-item">
          <div className="feature-icon">
            <i className="fa-solid fa-headset"></i>
          </div>
          <h3>24/7 SUPPORT</h3>
          <span className="feature-plus">+</span>
          <p>Our team is available 24/7 to help with any questions or concerns.</p>
        </div>

        <div className="feature-item">
          <div className="feature-icon">
            <i className="fa-solid fa-hand-holding-dollar"></i>
          </div>
          <h3>MONEY BACK</h3>
          <span className="feature-plus">+</span>
          <p>We offer a 100% money-back guarantee for your satisfaction.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
