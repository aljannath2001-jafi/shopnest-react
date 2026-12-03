
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const discount = product.originalPrice > product.price
    ? Math.round(
        (1 - product.price / product.originalPrice) * 100
      )
    : 0;

  return (
    <article className="product-card premium-product">

      <div className="product-image-wrap">
        {discount > 0 && (
          <span className="discount-badge">
            {discount}% OFF
          </span>
        )}

        <Link to={`/products/${product.id}`}>
          <img
            src={`/${product.imageUrl}`}
            alt={product.name}
            className="product-image"
            loading="lazy"
          />
        </Link>
      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

        <p className="product-rating">
          <Star size={16} fill="#f59e0b" color="#f59e0b" />
          {product.rating}
        </p>

        <p className="product-description">
          {product.description}
        </p>

        <p className="product-price">
          ₹{Number(product.price).toLocaleString("en-IN")}

          {discount > 0 && (
            <span className="original-price">
              ₹{Number(product.originalPrice).toLocaleString("en-IN")}
            </span>
          )}
        </p>

        <Link
          to={`/products/${product.id}`}
          className="view-details"
        >
          View Details
        </Link>

        <button
          className="add-to-cart"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>

      </div>
    </article>
  );
}

export default ProductCard;
