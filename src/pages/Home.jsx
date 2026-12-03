
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Headphones, Shirt,
  Footprints, BookOpen, ShoppingBag,
  LayoutGrid, Headset
} from "lucide-react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";

const categories = [
  { name: "Electronics", icon: Headphones },
  { name: "Clothing", icon: Shirt },
  { name: "Footwear", icon: Footprints },
  { name: "Books", icon: BookOpen }
];

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError("Unable to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="container premium-home">

      <section className="premium-hero">
        <div className="hero-content">
          <span className="hero-tag">
            THE EVERYDAY COLLECTION
          </span>

          <h1>
            Everyday essentials.
            <span> Extraordinary style.</span>
          </h1>

          <p>
            Explore electronics, fashion, footwear and
            books. Find your favourites, all in one place.
          </p>

          <Link to="/products" className="hero-button">
            Explore Collection <ArrowRight size={20} />
          </Link>

          <div className="hero-note">
            Discover more. Shop smarter.
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>
          <img
            src="/images/headphones.jpg"
            alt="Wireless headphones"
          />
          <div className="hero-floating-label">
            <ShoppingBag size={20} />
            Discover your favourites
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <span>EXPLORE COLLECTIONS</span>
          <h2>Shop by Category</h2>
          <p>Something for every lifestyle.</p>
        </div>

        <div className="premium-categories">
          {categories.map(({ name, icon: Icon }) => (
            <Link
              key={name}
              to={`/products?category=${encodeURIComponent(name)}`}
              className="premium-category"
            >
              <Icon size={38} strokeWidth={1.5} />
              <h3>{name}</h3>
              <span>Explore <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="featured-heading">
          <div className="section-heading">
            <span>CURATED FOR YOU</span>
            <h2>Featured Products</h2>
            <p>Explore our favourite picks.</p>
          </div>

          <Link to="/products" className="see-all">
            View all <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : (
          <div className="products-grid featured-grid">
            {products.slice(0, 4).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="store-benefits">
        <div>
          <ShoppingBag size={30} />
          <h3>Easy Shopping</h3>
          <p>A simple and convenient experience.</p>
        </div>

        <div>
          <LayoutGrid size={30} />
          <h3>Curated Collections</h3>
          <p>Discover products across categories.</p>
        </div>

        <div>
          <Headset size={30} />
          <h3>Get in Touch</h3>
          <Link to="/contact">Visit our contact page</Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
