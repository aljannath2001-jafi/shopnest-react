
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

function Footer() {
  return (
    <footer className="premium-footer">
      <div className="footer-grid">

        <div>
          <h2 className="footer-logo">
            <ShoppingBag size={25} /> ShopNest.
          </h2>
          <p>
            Your everyday shopping destination.
            Discover products that suit your lifestyle.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">All Products</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div>
          <h3>Collections</h3>
          <Link to="/products?category=Electronics">Electronics</Link>
          <Link to="/products?category=Clothing">Clothing</Link>
          <Link to="/products?category=Footwear">Footwear</Link>
          <Link to="/products?category=Books">Books</Link>
        </div>

        <div>
  <h3>Customer Care</h3>
  <p>Need help with your shopping?</p>
  <p>
    We're here to make your shopping
    experience simple and enjoyable.
  </p>
  <Link to="/contact">
    Contact our team →
  </Link>
</div>

      </div>

      <div className="footer-bottom">
        © 2026 ShopNest. All rights reserved.
        <span>Designed for a better shopping experience.</span>
      </div>
    </footer>
  );
}

export default Footer;
