
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");
const products = require("./data/products.json");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const orders = [];
const messages = [];

// Home API
app.get("/", (req, res) => {
  res.send("ShopNest Backend API is running!");
});

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find(
    (item) => String(item.id) === req.params.id
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
});

// Place order
app.post("/api/orders", (req, res) => {
  const { customer, items } = req.body;

  const validText = (value) =>
    typeof value === "string" && value.trim().length > 0;

  if (
    !customer ||
    !validText(customer.name) ||
    !/^[6-9]\d{9}$/.test(customer.phone || "") ||
    !validText(customer.email) ||
    !validText(customer.address) ||
    !validText(customer.city) ||
    !validText(customer.state) ||
    !/^[1-9]\d{5}$/.test(customer.pincode || "") ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return res.status(400).json({
      message: "Please provide valid order details."
    });
  }

  const orderItems = [];

  for (const item of items) {
    const product = products.find(
      (p) => String(p.id) === String(item.id)
    );

    if (
      !product ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1
    ) {
      return res.status(400).json({
        message: "Invalid product or quantity."
      });
    }

    orderItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity
    });
  }

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = Math.round(subtotal * 0.05 * 100) / 100;

  const order = {
    orderId: "SN-" + randomUUID(),
    customer,
    items: orderItems,
    subtotal,
    tax,
    total: subtotal + tax,
    paymentMethod: "Cash on Delivery",
    status: "Confirmed",
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  res.status(201).json({
    message: "Order placed successfully!",
    orderId: order.orderId,
    total: order.total,
    paymentMethod: order.paymentMethod,
    status: order.status,
    createdAt: order.createdAt
  });
});

// Contact message
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof message !== "string" ||
    !message.trim()
  ) {
    return res.status(400).json({
      message: "Please fill all fields correctly."
    });
  }

  messages.push({
    id: randomUUID(),
    name,
    email,
    message,
    createdAt: new Date().toISOString()
  });

  res.status(201).json({
    message: "Message submitted successfully!"
  });
});

app.listen(PORT, () => {
  console.log(
    `ShopNest server running on http://localhost:${PORT}`
  );
});
