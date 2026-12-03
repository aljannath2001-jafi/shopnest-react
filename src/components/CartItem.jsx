
import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="react-cart-item">
      <img
        src={`/${item.imageUrl}`}
        alt={item.name}
      />

      <div className="cart-product-info">
        <h3>{item.name}</h3>
        <p>₹{item.price}</p>

        <div className="quantity-controls">
          <button
            className="quantity-btn"
            onClick={() => updateQuantity(item.id, -1)}
          >
            −
          </button>

          <span>{item.quantity}</span>

          <button
            className="quantity-btn"
            onClick={() => updateQuantity(item.id, 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item-end">
        <h3>₹{(item.price * item.quantity).toFixed(2)}</h3>

        <button
          className="remove-item-btn"
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;