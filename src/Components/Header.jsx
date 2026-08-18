import "./Header.css";

function Header() {
  return (
    <header className="top-header">
      <div className="logo">Gonzimart</div>

      <div className="search-box">
        <select>
          <option>All Categories</option>
        </select>

        <input type="text" placeholder="Search here..." />

        <button>
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
    </header>
  );
}

export default Header;
