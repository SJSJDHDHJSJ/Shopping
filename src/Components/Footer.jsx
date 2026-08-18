import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>About Shop</h3>
          <p className="footer-desc">
            Loreum Ipsum Dolor Amet, Consetur Adipising Elit.{" "}
            <a href="#" className="read-more">
              Read More
            </a>
          </p>
          <p className="footer-contact">E.Hello@Uxper.com</p>
          <p className="footer-contact">T.(00)342 489 33</p>
        </div>

        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Store Locator</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Customer Care</h3>
          <ul>
            <li><a href="#">Size Guide</a></li>
            <li><a href="#">Help &amp; FAQ&apos;s</a></li>
            <li><a href="#">Return My Order</a></li>
            <li><a href="#">Refer A Friend</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Terms &amp; Policies</h3>
          <ul>
            <li><a href="#">Duties &amp; Taxes</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Privacy &amp; Policy</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Follow Us</h3>
          <ul>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Tiktok</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="copyright-area">
            <div className="footer-logo-icon">
              <i className="fa-solid fa-circle-notch"></i>
            </div>
            <span>Shishir&amp;Brothers.All Rights Reserved</span>
          </div>

          <div className="payment-area">
            <span className="payment-icon"><i className="fa-brands fa-cc-visa"></i></span>
            <span className="payment-icon"><i className="fa-brands fa-cc-mastercard"></i></span>
            <span className="payment-icon"><i className="fa-brands fa-cc-stripe"></i></span>
            <span className="payment-icon"><i className="fa-brands fa-cc-paypal"></i></span>

            <div className="footer-dropdowns">
              <div className="footer-select-wrapper">
                <span>EN</span>
                <i className="fa-solid fa-chevron-down"></i>
              </div>

              <div className="footer-select-wrapper">
                <span>USD</span>
                <i className="fa-solid fa-chevron-down"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
