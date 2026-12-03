import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

function Cart() {
  const {
    cart,
    cartCount,
    subtotal,
    tax,
    total
  } = useCart();

  if (cart.length === 0) {
    return (
      <main className="container empty-cart">
        <h1>Your Cart is Empty</h1>
        <p>Add your favourite products to get started.</p>

        <Link to="/products" className="shop-now">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="container">

      <h1>Shopping Cart ({cartCount})</h1>

      <div className="react-cart-layout">

        <section className="react-cart-list">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <Link to="/products" className="back-link">
            ← Continue Shopping
          </Link>
        </section>

        <aside className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Tax (5%)</span>
            <span>₹{tax.toFixed(2)}</span>
          </div>

          <hr />

          <div className="summary-row grand-total">
            <strong>Total</strong>
            <strong>₹{total.toFixed(2)}</strong>
          </div>

          <Link to="/checkout" className="checkout-btn checkout-link">
                Proceed to Checkout
          </Link>
        </aside>

      </div>
    </main>
  );
}

export default Cart;