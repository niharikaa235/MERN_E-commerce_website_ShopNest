import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchContainerRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch product suggestions from database when typing
  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setShowDropdown(true);
      try {
        const res = await fetch(`/api/products?keyword=${encodeURIComponent(query.trim())}`);
        const data = await res.json();
        setSuggestions(Array.isArray(data) ? data.slice(0, 6) : []);
      } catch (err) {
        console.error('Error fetching search suggestions:', err);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowDropdown(false);
      navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleSelectProduct = (productId) => {
    setShowDropdown(false);
    setQuery('');
    navigate(`/product/${productId}`);
  };

  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <img 
            src="/ShopNestLogo.png" 
            alt="ShopNest" 
            style={{ height: '36px', width: '36px', borderRadius: '8px', objectFit: 'cover', filter: 'drop-shadow(0 2px 8px rgba(249, 115, 22, 0.35))' }} 
          />
          ShopNest
        </Link>
      </div>

      {/* Top Middle Search Bar */}
      <div className="nav-search-container" ref={searchContainerRef}>
        <form onSubmit={handleSearchSubmit} className="nav-search-wrapper">
          <span className="nav-search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <input
            type="text"
            className="nav-search-input"
            placeholder="Search products, categories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              if (query.trim() && suggestions.length > 0) setShowDropdown(true);
            }}
          />
          {query && (
            <button type="button" className="nav-search-clear" onClick={handleClear} aria-label="Clear search">
              ✕
            </button>
          )}
        </form>

        {/* Live Product Suggestions Dropdown */}
        {showDropdown && (
          <div className="nav-search-suggestions">
            {loading ? (
              <div className="nav-suggestion-loading">
                <div className="spinner-sm"></div> Searching product database...
              </div>
            ) : suggestions.length > 0 ? (
              <>
                {suggestions.map((item) => (
                  <div 
                    key={item._id} 
                    className="nav-suggestion-item" 
                    onClick={() => handleSelectProduct(item._id)}
                  >
                    <img 
                      src={item.imageUrl || 'https://via.placeholder.com/50'} 
                      alt={item.name} 
                      className="nav-suggestion-thumb" 
                    />
                    <div className="nav-suggestion-info">
                      <div className="nav-suggestion-title">{item.name}</div>
                      <span className="nav-suggestion-category">{item.category}</span>
                    </div>
                    <div className="nav-suggestion-price">₹{item.price?.toFixed(2)}</div>
                  </div>
                ))}
                <div 
                  className="nav-suggestion-footer" 
                  onClick={handleSearchSubmit}
                >
                  View all results for "{query}" →
                </div>
              </>
            ) : (
              <div className="nav-suggestion-empty">
                No matching products found for "{query}"
              </div>
            )}
          </div>
        )}
      </div>

      <ul className="navbar-links">
        <li><Link to="/shop">Shop</Link></li>
        
        {/* Wishlist Link - Only visible for authenticated non-admin users */}
        {user && user.role !== 'admin' && (
          <li><Link to="/wishlist">Wishlist ❤️ ({wishlistItems.length})</Link></li>
        )}

        {/* Cart Link - Only visible for authenticated non-admin users */}
        {user && user.role !== 'admin' && (
          <li><Link to="/cart">Cart ({cartItems.length})</Link></li>
        )}

        {/* Admin Dashboard Quick Access Link */}
        {user && user.role === 'admin' && (
          <li>
            <Link to="/admin" style={{ color: '#f97316', fontWeight: 'bold', background: 'rgba(249,115,22,0.15)', borderRadius: '20px', padding: '6px 14px' }}>
              ⚙️ Admin Panel
            </Link>
          </li>
        )}

        {user ? (
          <>
            <li><Link to="/profile">Hi, {user.name.split(' ')[0]}</Link></li>
            <li><button onClick={handleLogout} className="btn-logout">Logout</button></li>
          </>
        ) : (
          <li>
            <Link to="/login" style={{ color: '#fff', background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', borderRadius: '20px', padding: '6px 18px', fontWeight: 'bold' }}>
              Login
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;

