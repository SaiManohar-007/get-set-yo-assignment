import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

const mockProducts = [
  // Electronics
  { id: 1, name: "Laptop Pro", category: "Electronics", price: 1200 },
  { id: 2, name: "Phone Max", category: "Electronics", price: 850 },
  { id: 3, name: "Headphones", category: "Electronics", price: 220 },
  { id: 4, name: "Smartwatch", category: "Electronics", price: 300 },
  { id: 5, name: "Tablet Air", category: "Electronics", price: 650 },
  { id: 6, name: "Bluetooth Speaker", category: "Electronics", price: 180 },

  // Fashion
  { id: 7, name: "Running Shoes", category: "Fashion", price: 150 },
  { id: 8, name: "T-Shirt", category: "Fashion", price: 40 },
  { id: 9, name: "Jacket", category: "Fashion", price: 200 },
  { id: 10, name: "Jeans Classic", category: "Fashion", price: 90 },
  { id: 11, name: "Sunglasses", category: "Fashion", price: 120 },
  { id: 12, name: "Leather Wallet", category: "Fashion", price: 75 },

  // Home
  { id: 13, name: "Coffee Maker", category: "Home", price: 95 },
  { id: 14, name: "Cookware Set", category: "Home", price: 180 },
  { id: 15, name: "Vacuum Cleaner", category: "Home", price: 250 },
  { id: 16, name: "Air Purifier", category: "Home", price: 310 },
  { id: 17, name: "Desk Lamp", category: "Home", price: 45 },
  { id: 18, name: "Electric Kettle", category: "Home", price: 60 },

  // Furniture
  { id: 19, name: "Gaming Chair", category: "Furniture", price: 350 },
  { id: 20, name: "Office Desk", category: "Furniture", price: 420 },
  { id: 21, name: "Bookshelf", category: "Furniture", price: 260 },
  { id: 22, name: "Bed Frame", category: "Furniture", price: 800 },
  { id: 23, name: "Dining Table", category: "Furniture", price: 950 },
  { id: 24, name: "Sofa Set", category: "Furniture", price: 1200 },

  // Sports & Books
  { id: 25, name: "Tennis Racket", category: "Sports", price: 180 },
  { id: 26, name: "Yoga Mat", category: "Sports", price: 60 },
  { id: 27, name: "Basketball", category: "Sports", price: 50 },
  { id: 28, name: "Fiction Novel", category: "Books", price: 25 },
  { id: 29, name: "Cookbook Deluxe", category: "Books", price: 40 },
  { id: 30, name: "Science Journal", category: "Books", price: 55 },
];


export default function FilterableList() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = ["All", ...new Set(mockProducts.map(p => p.category))];
  const minAvailable = Math.min(...mockProducts.map(p => p.price));
  const maxAvailable = Math.max(...mockProducts.map(p => p.price));

  const [nameFilter, setNameFilter] = useState(searchParams.get("name") || "");
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get("category") || "All");
  const [minPrice, setMinPrice] = useState(Number(searchParams.get("min")) || minAvailable);
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("max")) || maxAvailable);

  useEffect(() => {
    const params = {};
    if (nameFilter) params.name = nameFilter;
    if (categoryFilter && categoryFilter !== "All") params.category = categoryFilter;
    if (minPrice !== minAvailable) params.min = minPrice;
    if (maxPrice !== maxAvailable) params.max = maxPrice;
    setSearchParams(params);
  }, [nameFilter, categoryFilter, minPrice, maxPrice]);

  const filtered = mockProducts.filter(p => {
    const matchName = p.name.toLowerCase().includes(nameFilter.toLowerCase());
    const matchCategory = categoryFilter === "All" || p.category === categoryFilter;
    const matchPrice = p.price >= Math.min(minPrice, maxPrice) && p.price <= Math.max(minPrice, maxPrice);
    return matchName && matchCategory && matchPrice;
  });

  const clearFilters = () => {
    setNameFilter("");
    setCategoryFilter("All");
    setMinPrice(minAvailable);
    setMaxPrice(maxAvailable);
  };

  return (
    <div className="filterable-list">
      <div className="container">
        <div className="page-header">
          <h2>Products</h2>
          <div className="results-count">
            Showing {filtered.length} of {mockProducts.length} items
          </div>
        </div>

        <div className="filters-section">
          <div className="filters-grid">
            <div className="filter-group">
              <label className="filter-label">Search Products</label>
              <div className="input-with-icon">
                <input 
                  value={nameFilter} 
                  onChange={e => setNameFilter(e.target.value)} 
                  placeholder="Search by name..."
                  className="filter-input"
                />
                <span className="search-icon">🔍</span>
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-label">Category</label>
              <select 
                value={categoryFilter} 
                onChange={e => setCategoryFilter(e.target.value)}
                className="filter-select"
              >
                {categories.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-label">Price Range</label>
              <div className="price-range">
                <div className="price-inputs">
                  <div className="price-input-group">
                    <label>Min</label>
                    <input 
                      type="number" 
                      min={minAvailable} 
                      max={maxAvailable}
                      value={minPrice}
                      onChange={e => setMinPrice(+e.target.value)}
                      className="price-input"
                    />
                  </div>
                  <div className="price-input-group">
                    <label>Max</label>
                    <input 
                      type="number" 
                      min={minAvailable} 
                      max={maxAvailable}
                      value={maxPrice}
                      onChange={e => setMaxPrice(+e.target.value)}
                      className="price-input"
                    />
                  </div>
                </div>
                <div className="sliders">
                  <input 
                    type="range" 
                    min={minAvailable} 
                    max={maxAvailable} 
                    value={minPrice} 
                    onChange={e => setMinPrice(+e.target.value)}
                    className="range-slider"
                  />
                  <input 
                    type="range" 
                    min={minAvailable} 
                    max={maxAvailable} 
                    value={maxPrice} 
                    onChange={e => setMaxPrice(+e.target.value)}
                    className="range-slider"
                  />
                </div>
                <div className="price-display">
                  ₹{minPrice} - ₹{maxPrice}
                </div>
              </div>
            </div>

            <div className="filter-group">
              <button onClick={clearFilters} className="clear-filters-btn">
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        <div className="products-grid">
          {filtered.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <div className="image-placeholder">
                  {product.name.charAt(0)}
                </div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-category">{product.category}</span>
                <div className="product-price">₹{product.price}</div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="no-results">
              <div className="no-results-icon">😕</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters to see more results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}