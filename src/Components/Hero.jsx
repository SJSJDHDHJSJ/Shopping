import "./Hero.css";
import model1 from "../assets/images/model1.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="left-panel"></div>

      <div className="right-panel">
        <img src={model1} alt="Fashion model" />
      </div>

      <div className="hero-card">
        <p className="sale">WINTER SALE 50% OFF</p>
        <h1>Design For Beauty</h1>
        <p className="description">
          You Can Have Anything You Want In Life. <br />
          You Dress For It.
        </p>
        <button>All Collection</button>
      </div>
    </section>
  );
}

export default Hero;
