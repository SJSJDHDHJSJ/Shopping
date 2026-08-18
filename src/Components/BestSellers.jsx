import "./BestSellers.css";
import model from "../assets/images/model.jpeg";
import model2 from "../assets/images/model2.jpg";
import model4 from "../assets/images/model4.jpg";

function BestSellers() {
  return (
    <section className="best-sellers-section">
      <h2 className="section-title">Best Sell Product</h2>

      <div className="filter-buttons">
        <button className="active">All</button>
        <button>Casual Shirt</button>
        <button>Formal Shirt</button>
        <button>T-Shirt</button>
        <button>Hoddi</button>
        <button>Linde Wear</button>
        <button>Pant</button>
      </div>

      <div className="product-grid">
        <div className="product-card">
          <div className="product-img">
            <img
              src="https://imgs.search.brave.com/x76tMGVnblitEDgGoTiiAq6N2LFenJ1RyfSXowubYRM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/NmZhNjdiMWYyMDdm/ODQ2Y2QwNWI1YTEv/Njk0ZDFhYmE5MWEx/M2EwYmZlYzc1MGM0/X0JvdGlrYV9Ib21l/cGFnZV9DbGllbnRf/Sm9yZGFjaGUuYXZp/Zg"
              alt="Product"
            />
          </div>
          <div className="product-info">
            <p className="product-name">Denim Womens&apos; Coat</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Denim mens&apos; set</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model2} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Grey Hoodie</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model4} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Pink Cardigan</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img
              src="https://imgs.search.brave.com/x76tMGVnblitEDgGoTiiAq6N2LFenJ1RyfSXowubYRM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/NmZhNjdiMWYyMDdm/ODQ2Y2QwNWI1YTEv/Njk0ZDFhYmE5MWEx/M2EwYmZlYzc1MGM0/X0JvdGlrYV9Ib21l/cGFnZV9DbGllbnRf/Sm9yZGFjaGUuYXZp/Zg"
              alt="Product"
            />
          </div>
          <div className="product-info">
            <p className="product-name">Denim Womens&apos; Coat</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Denim mens&apos; set</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model2} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Grey Hoodie</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model4} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Pink Cardigan</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img
              src="https://imgs.search.brave.com/x76tMGVnblitEDgGoTiiAq6N2LFenJ1RyfSXowubYRM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cHJvZC53ZWJzaXRl/LWZpbGVzLmNvbS82/NmZhNjdiMWYyMDdm/ODQ2Y2QwNWI1YTEv/Njk0ZDFhYmE5MWEx/M2EwYmZlYzc1MGM0/X0JvdGlrYV9Ib21l/cGFnZV9DbGllbnRf/Sm9yZGFjaGUuYXZp/Zg"
              alt="Product"
            />
          </div>
          <div className="product-info">
            <p className="product-name">Denim Womens&apos; Coat</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Denim mens&apos; set</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model2} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Grey Hoodie</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>

        <div className="product-card">
          <div className="product-img">
            <img src={model4} alt="Product" />
          </div>
          <div className="product-info">
            <p className="product-name">Pink Cardigan</p>
            <p className="product-price">$150.00</p>
          </div>
        </div>
      </div>

      <div className="load-more-container">
        <button className="load-more-btn">Load More</button>
      </div>
    </section>
  );
}

export default BestSellers;
