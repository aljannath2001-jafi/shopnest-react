import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProducts } from "../services/api";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        const data = await getProducts();

        const selectedProduct = data.find(
          (item) => String(item.id) === id
        );

        if (active) {
          setProduct(selectedProduct || null);
        }
      } catch {
        if (active) {
          setError("Unable to load product details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container" role="status">
        <div className="spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!product) {
    return (
      <main className="container">
        <h2>Product not found</h2>
        <Link to="/products">Back to Products</Link>
      </main>
    );
  }

  return (
    <main className="container">

      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <section className="product-detail">

        <div className="detail-image">
          <img
            src={`/${product.imageUrl}`}
            alt={product.name}
          />
        </div>

        <div className="detail-info">

          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <p className="product-rating">
            ⭐ {product.rating} / 5
          </p>

          <p className="detail-description">
            {product.description}
          </p>

          <p className="product-price">
            ₹{product.price}

            <span className="original-price">
              ₹{product.originalPrice}
            </span>
          </p>

          <button
            className="add-to-cart"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <Link to="/cart" className="view-details">
            View Cart
          </Link>

        </div>
      </section>
    </main>
  );
}

export default ProductDetail;