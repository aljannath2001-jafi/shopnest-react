
import { NavLink } from "react-router-dom";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();

  return (
    <div className="store-header">
      <div className="announcement-bar">
        Discover something new. Shop your everyday favourites.
      </div>

      <header className="header">
        <NavLink to="/" className="logo">
          <ShoppingBag size={28} />
          ShopNest<span>.</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <NavLink to="/cart" className="cart-summary">
          <ShoppingCart size={21} />
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </NavLink>
      </header>
    </div>
  );
}

export default Navbar;
