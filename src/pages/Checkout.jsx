
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  MapPin,
  Banknote,
  ShoppingBag
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/api";

function Checkout() {
  const { cart, subtotal, tax, total, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const result = await placeOrder({
        customer: form,
        items: cart.map((item) => ({
          id: item.id,
          quantity: item.quantity
        }))
      });

      setOrder(result);
      clearCart();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Order success screen
  if (order) {
    return (
      <main className="container">
        <div className="order-success-card">

          <div className="success-icon">
            <CheckCircle size={65} />
          </div>

          <h1>Order Placed Successfully!</h1>

          <p>
            Thank you for shopping with ShopNest.
            Your demo order has been confirmed.
          </p>

          <div className="confirmation-details">

            <div>
              <span>Order ID</span>
              <strong>{order.orderId}</strong>
            </div>

            <div>
              <span>Order Date</span>
              <strong>
                {new Date(order.createdAt)
                  .toLocaleDateString("en-IN")}
              </strong>
            </div>

            <div>
              <span>Payment Method</span>
              <strong>{order.paymentMethod}</strong>
            </div>

            <div>
              <span>Order Status</span>
              <strong className="confirmed-status">
                Confirmed
              </strong>
            </div>

            <div>
              <span>Total Amount</span>
              <strong>₹{order.total.toFixed(2)}</strong>
            </div>

          </div>

          <Link to="/products" className="hero-button">
            <ShoppingBag size={19} />
            Continue Shopping
          </Link>

        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="container empty-cart">
        <h1>Your Cart is Empty</h1>
        <Link to="/products" className="shop-now">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="container">

      <div className="checkout-heading">
        <Link to="/cart" className="back-link">
          ← Back to Cart
        </Link>

        <h1>Checkout</h1>
        <p>Complete your delivery details below.</p>
      </div>

      <form
        className="checkout-layout"
        onSubmit={handleSubmit}
      >

        <section className="checkout-form-card">

          <h2>
            <MapPin size={23} />
            Shipping Details
          </h2>

          <div className="checkout-fields">

            <label>
              Full Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </label>

            <label>
              Mobile Number
              <input
                name="phone"
                type="tel"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                required
              />
            </label>

            <label className="full-width">
              Email Address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </label>

            <label className="full-width">
              Delivery Address
              <textarea
                name="address"
                rows={4}
                value={form.address}
                onChange={handleChange}
                placeholder="House number, street and area"
                required
              />
            </label>

            <label>
              City
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter city"
                required
              />
            </label>

            <label>
              State
              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
              />
            </label>

            <label>
              PIN Code
              <input
                name="pincode"
                inputMode="numeric"
                pattern="[1-9][0-9]{5}"
                maxLength={6}
                value={form.pincode}
                onChange={handleChange}
                placeholder="6-digit PIN code"
                required
              />
            </label>

          </div>

          <h2 className="payment-heading">
            Payment Method
          </h2>

          <div className="payment-option">
            <Banknote size={30} />
            <div>
              <strong>Cash on Delivery</strong>
              <p>Demo payment method. No actual charge.</p>
            </div>
            <CheckCircle size={23} />
          </div>

        </section>

        <aside className="order-summary">

          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img
                src={`/${item.imageUrl}`}
                alt={item.name}
              />
              <div>
                <strong>{item.name}</strong>
                <p>Qty: {item.quantity}</p>
              </div>
              <strong>
                ₹{(item.price * item.quantity).toFixed(2)}
              </strong>
            </div>
          ))}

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

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="checkout-btn"
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

          <p className="checkout-note">
            This is a demonstration order.
            No products will be shipped.
          </p>

        </aside>

      </form>
    </main>
  );
}

export default Checkout;
