import { useState, useEffect } from "react";
import { getProducts } from "../services/api";
import ProductGrid from "../components/ProductGrid";
import CategoryFilter from "../components/CategoryFilter";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError(
          "Unable to load products. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = products.filter(
    (product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase().trim());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    }
  );

  return (
    <main className="container">
      <section className="welcome">
        <h1>Explore Our Products</h1>
        <p>Find your favourite products at ShopNest.</p>
      </section>

      <input
        type="search"
        id="search-input"
        placeholder="Search products..."
        aria-label="Search products"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <h2>Our Products</h2>

      {loading ? (
        <div className="loading-container" role="status">
          <div className="spinner"></div>
          <p>Loading products...</p>
        </div>
      ) : error ? (
        <p className="error-message" role="alert">
          {error}
        </p>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </main>
  );
}

export default Products;