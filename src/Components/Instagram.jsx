import "./Instagram.css";
import model from "../assets/images/model.jpeg";
import model6 from "../assets/images/model6.jpg";
import model7 from "../assets/images/model7.jpg";
import model8 from "../assets/images/model8.jpg";
import model9 from "../assets/images/model9.jpg";
import model10 from "../assets/images/model10.jpg";
import model11 from "../assets/images/model11.jpg";

function Instagram() {
  return (
    <section className="instagram-section">
      <h2 className="section-title">Instagram With #September</h2>

      <div className="insta-grid">
        <div className="insta-item big-item">
          <img src={model} alt="Insta 1" />
        </div>

        <div className="insta-right-grid">
          <div className="insta-item">
            <img src={model6} alt="Insta 2" />
          </div>

          <div className="insta-item">
            <img src={model7} alt="Insta 3" />
          </div>

          <div className="insta-item">
            <img src={model9} alt="Insta 4" />
          </div>

          <div className="insta-item">
            <img src={model8} alt="Insta 5" />
          </div>

          <div className="insta-item">
            <img src={model10} alt="Insta 6" />
          </div>

          <div className="insta-item">
            <img src={model11} alt="Insta 7" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Instagram;
