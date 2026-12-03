
import { useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import { sendContactMessage } from "../services/api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setSuccess(false);
    setError("");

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
    setSuccess(false);

    try {
      await sendContactMessage(form);

      setSuccess(true);

      setForm({
        name: "",
        email: "",
        message: ""
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">

      <section className="welcome">
        <h1>How Can We Help You?</h1>
        <p>
          Have a question? We'd love to hear from you.
        </p>
      </section>

      <div className="contact-card">

        <h2>Get in Touch</h2>
        <p>Fill in your details and send us a message.</p>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Your Message</label>

          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="How can we help you?"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="add-to-cart"
            disabled={loading}
          >
            <Send size={17} />
            {loading ? "Sending..." : "Send Message"}
          </button>

          {success && (
            <div className="contact-success" role="status">
              <CheckCircle size={42} />
              <h3>Message Submitted Successfully!</h3>
              <p>
                Thank you for contacting ShopNest.
                Your demo message has been received.
              </p>
            </div>
          )}

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

        </form>
      </div>
    </main>
  );
}

export default Contact;
