import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const CATEGORIES = [
  {
    name: 'Electronics',
    icon: '⚡',
    count: '10 Items',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
  },
  {
    name: 'Furniture',
    icon: '🛋️',
    count: '10 Items',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
  },
  {
    name: 'Clothing',
    icon: '👕',
    count: '10 Items',
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
  },
  {
    name: 'Home & Kitchen',
    icon: '🍳',
    count: '10 Items',
    imageUrl: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
  },
  {
    name: 'Fitness & Outdoors',
    icon: '👟',
    count: '10 Items',
    imageUrl: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800'
  },
  {
    name: 'Kids',
    icon: '🧸',
    count: '10 Items',
    imageUrl: '/images/products/teddy_bear.jpg'
  },
  {
    name: 'Accessories',
    icon: '🕶️',
    count: '10 Items',
    imageUrl: '/images/products/sunglasses.jpg'
  }
];

const Home = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setAllProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleCategoryClick = (catName) => {
    navigate(`/shop?category=${encodeURIComponent(catName)}`);
  };

  const displayedProducts = selectedCategory === 'All' 
    ? allProducts.slice(0, 8)
    : allProducts.filter(p => p.category === selectedCategory).slice(0, 8);

  return (
    <div className="home-container" style={{ maxWidth: '1400px', margin: '0 auto 60px auto', padding: '0 40px' }}>
      
      {/* Hero Banner */}
      <div className="hero-banner">
        <h1>Welcome to ShopNest</h1>
        <p>Explore top-tier collections across 7 curated categories with 10+ premium products each.</p>
        <div style={{ marginTop: '25px' }}>
          <Link to="/shop" className="btn" style={{ padding: '14px 32px', fontSize: '1.1rem' }}>
            Browse Full Catalog →
          </Link>
        </div>
      </div>

      {/* Featured Categories Showcase */}
      <section className="categories-section">
        <div className="categories-header">
          <div>
            <h2>Explore Categories</h2>
            <p style={{ color: '#a1a1aa', marginTop: '4px' }}>Discover 10 handpicked items per category</p>
          </div>
          <Link to="/shop" style={{ color: '#f97316', fontWeight: '600', textDecoration: 'none' }}>
            View All Categories →
          </Link>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat.name} 
              className="category-card" 
              onClick={() => handleCategoryClick(cat.name)}
            >
              <img src={cat.imageUrl} alt={cat.name} className="category-card-img" />
              <div className="category-card-overlay">
                <div className="category-card-title">
                  <span>{cat.icon}</span> {cat.name}
                </div>
                <div className="category-card-count">{cat.count}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products By Category Section */}
      <section style={{ margin: '40px 0 60px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
          <h2 style={{ fontSize: '2rem', color: '#fafafa' }}>Featured Collection</h2>
        </div>

        {/* Category Pills Filter */}
        <div className="category-pills">
          <button 
            className={`category-pill ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            🔥 All Featured
          </button>
          {CATEGORIES.map((cat) => (
            <button 
              key={cat.name}
              className={`category-pill ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.name)}
            >
              <span>{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', margin: '60px', color: '#f97316' }}>Loading Products...</div>
        ) : displayedProducts.length > 0 ? (
          <div className="product-grid">
            {displayedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', margin: '40px 0', color: '#a1a1aa' }}>
            No products found in this category.
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

