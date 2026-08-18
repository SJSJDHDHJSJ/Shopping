import "./Gallery.css";
import model3 from "../assets/images/model3.jpg";

function Gallery() {
  return (
    <section className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-item">
          <img
            src="https://i.pinimg.com/736x/da/28/e7/da28e7e165e724e181a90e88996f3b1b.jpg"
            alt="Man"
          />
        </div>

        <div className="gallery-item">
          <img
            src="https://i.pinimg.com/736x/f2/81/71/f28171edf3d347ba4491839189afd47f.jpg"
            alt="Woman"
          />
        </div>

        <div className="gallery-item">
          <img src={model3} alt="Kids" />
        </div>
      </div>
    </section>
  );
}

export default Gallery;
