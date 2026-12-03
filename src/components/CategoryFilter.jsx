function CategoryFilter({
  selectedCategory,
  setSelectedCategory
}) {
  const categories = [
    "All",
    "Electronics",
    "Clothing",
    "Footwear",
    "Books"
  ];

  return (
    <nav className="category-filters">
      {categories.map((category) => (
        <button
          key={category}
          className={`filter-btn ${
            selectedCategory === category
              ? "active"
              : ""
          }`}
          onClick={() =>
            setSelectedCategory(category)
          }
        >
          {category}
        </button>
      ))}
    </nav>
  );
}

export default CategoryFilter;