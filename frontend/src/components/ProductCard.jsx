import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleWishlistItem } from '../redux/wishlistSlice';
import { AuthContext } from '../context/AuthContext';
import '../styles/product.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  const isFavorited = wishlistItems.some((item) => item._id === product._id);

  const handleToggleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      alert('Please log in to save products to your Wishlist!');
      navigate('/login');
      return;
    }

    // Toggle locally in Redux state
    dispatch(toggleWishlistItem(product));

    // If logged in, sync with backend database
    if (user && user.token) {
      try {
        await fetch('/api/auth/wishlist/toggle', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user.token}`
          },
          body: JSON.stringify({ productId: product._id })
        });
      } catch (err) {
        console.error('Wishlist sync failed:', err);
      }
    }
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <button 
          type="button" 
          className={`wishlist-heart-btn ${isFavorited ? 'active' : ''}`}
          onClick={handleToggleWishlist}
          title={isFavorited ? 'Remove from Wishlist' : 'Add to Wishlist'}
          aria-label="Toggle Wishlist"
        >
          {isFavorited ? '❤️' : '🤍'}
        </button>

        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="product-image" 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800';
          }}
        />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        
        {/* Star Ratings Summary */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: '4px 0 10px 0' }}>
          <span style={{ color: '#f59e0b', fontSize: '13px' }}>★</span>
          <span style={{ color: '#d4d4d8', fontSize: '13px', fontWeight: '600' }}>
            {product.ratings ? product.ratings.toFixed(1) : 'New'}
          </span>
          <span style={{ color: '#71717a', fontSize: '12px' }}>
            ({product.numReviews || 0})
          </span>
        </div>

        <p className="price">₹{product.price?.toFixed(2)}</p>
        <Link to={`/product/${product._id}`} className="btn" style={{ width: '100%' }}>View Details</Link>
      </div>
    </div>
  );
};

export default ProductCard;
