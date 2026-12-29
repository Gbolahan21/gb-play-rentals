import { memo, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import Brand from "./Brand";

function Header({ itemCount, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="header">
      <div className="nav wrap">
        <Brand onClick={() => navigate("home")} />

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <button onClick={() => navigate("home")}>Home</button>

          <button onClick={() => navigate("games")}>Our games</button>

          <button onClick={() => navigate("how-it-works")}>How it works</button>

          <button className="cart-nav" onClick={() => navigate("cart")}>
            <ShoppingBag size={18} />
            Cart <span>{itemCount}</span>
          </button>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default memo(Header);
