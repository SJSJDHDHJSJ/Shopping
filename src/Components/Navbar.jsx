import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="menu-btn">
        <i className="fa-solid fa-bars"></i>
      </div>

      <ul className="nav-links">
        <li>BROWSE CATEGORIES</li>
        <li>HOME</li>
        <li>SHOP</li>
        <li>BLOG</li>
        <li>CONTACT US</li>
      </ul>

      <div className="nav-icons">
        <span>LOGIN/REGISTER</span>
        <i className="fa-solid fa-magnifying-glass"></i>
        <i className="fa-solid fa-heart"></i>
        <i className="fa-solid fa-cart-shopping"></i>
      </div>
    </nav>
  );
}

export default Navbar;
