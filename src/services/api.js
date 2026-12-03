
import axios from "axios";

const PRODUCT_URL =
  import.meta.env.VITE_PRODUCTS_API_URL;

const API_URL = PRODUCT_URL.replace(/\/products\/?$/, "");

export const getProducts = async () => {
  const response = await axios.get(PRODUCT_URL);
  return response.data;
};

export const placeOrder = async (orderData) => {
  const response = await axios.post(
    `${API_URL}/orders`,
    orderData
  );

  return response.data;
};

export const sendContactMessage = async (formData) => {
  const response = await axios.post(
    `${API_URL}/contact`,
    formData
  );

  return response.data;
};
