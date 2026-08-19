import React, { useContext, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toggleWishlistItem } from '../redux/wishlistSlice';
import { addToCart } from '../redux/cartSlice';
import { AuthContext } from '../context/AuthContext';
import '../styles/product.css';

const Wishlist = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  useEffect(() => {
    if (!user) {
      alert('Please log in to access your Wishlist.');
      navigate('/login');
    }
  }, [user, navigate]);

  const handleRemove = async (product) => {
    dispatch(toggleWishlistItem(product));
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
        console.error('Failed to sync wishlist removal:', err);
      }
    }
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      qty: 1
    }));
    alert(`"${product.name}" added to your cart!`);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ fontSize: '2rem', color: '#fafafa' }}>My Wishlist ❤️ ({wishlistItems.length})</h2>
        <Link to="/shop" style={{ color: '#f97316', fontWeight: '600' }}>← Continue Shopping</Link>
      </div>

      {wishlistItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: '#18181b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ fontSize: '4rem', marginBottom: '15px' }}>💔</div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: '#fafafa' }}>Your Wishlist is Empty</h3>
          <p style={{ color: '#a1a1aa', marginBottom: '25px' }}>Explore our catalog and heart your favorite items to save them here!</p>
          <Link to="/shop" className="btn" style={{ padding: '12px 28px' }}>Explore Shop</Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlistItems.map((product) => (
            <div key={product._id} className="product-card">
              <button 
                type="button" 
                className="wishlist-heart-btn active"
                onClick={() => handleRemove(product)}
                title="Remove from Wishlist"
              >
                ❤️
              </button>

              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="product-image" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=800';
                }}
              />
              <div className="product-info">
                <h3>{product.name}</h3>
                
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
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button onClick={() => handleAddToCart(product)} className="btn" style={{ width: '100%' }}>
                    Add to Shopping Cart
                  </button>
                  <Link to={`/product/${product._id}`} style={{ textAlign: 'center', color: '#a1a1aa', fontSize: '0.85rem', textDecoration: 'none' }}>
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
