import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const CATEGORIES = [
  'All',
  'Electronics',
  'Furniture',
  'Clothing',
  'Home & Kitchen',
  'Fitness & Outdoors',
  'Kids',
  'Accessories'
];

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const search = searchParams.get('search') || '';
  const selectedCategory = searchParams.get('category') || 'All';

  const handleSearchChange = (e) => {
    const val = e.target.value;
    const newParams = {};
    if (val) newParams.search = val;
    if (selectedCategory && selectedCategory !== 'All') newParams.category = selectedCategory;
    setSearchParams(newParams);
  };

  const handleCategorySelect = (cat) => {
    const newParams = {};
    if (search) newParams.search = search;
    if (cat !== 'All') newParams.category = cat;
    setSearchParams(newParams);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = 
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase())) ||
      (p.description && p.description.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = 
      selectedCategory === 'All' || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="shop-container" style={{ maxWidth: '1400px', margin: '30px auto 60px auto', padding: '0 40px' }}>
      <div style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '2.2rem', color: '#fafafa', marginBottom: '8px' }}>
          {selectedCategory !== 'All' 
            ? `${selectedCategory} Collection` 
            : search 
            ? `Search Results for "${search}"` 
            : 'All Products'}
        </h2>
        <p style={{ color: '#a1a1aa' }}>
          Showing {filteredProducts.length} items {selectedCategory !== 'All' ? `in ${selectedCategory}` : ''}
        </p>
      </div>

      {/* Category Pills Filter Bar */}
      <div className="category-pills">
        {CATEGORIES.map((cat) => (
          <button 
            key={cat}
            className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => handleCategorySelect(cat)}
          >
            {cat === 'All' ? '🌐 All Items' : cat}
          </button>
        ))}
      </div>

      {/* Search Input Filter */}
      <input 
        type="text" 
        placeholder="Filter products by keyword..." 
        value={search}
        onChange={handleSearchChange}
        className="search-bar"
      />

      {/* Product Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', margin: '60px', color: '#f97316' }}>Loading Catalog...</div>
      ) : filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', margin: '60px 0', padding: '40px', background: '#18181b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🔍</div>
          <h3 style={{ color: '#fafafa', marginBottom: '10px' }}>No products found</h3>
          <p style={{ color: '#a1a1aa', marginBottom: '20px' }}>
            No items matched your filter criteria {selectedCategory !== 'All' ? `in ${selectedCategory}` : ''}.
          </p>
          <button onClick={() => setSearchParams({})} className="btn">
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;


