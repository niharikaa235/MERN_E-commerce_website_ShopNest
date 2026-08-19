import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { toggleWishlistItem } from '../redux/wishlistSlice';
import { AuthContext } from '../context/AuthContext';
import '../styles/product.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Review Form state
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewError, setReviewError] = useState('');

  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const isFavorited = product ? wishlistItems.some((item) => item._id === product._id) : false;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!user) {
      alert('Please log in to add items to your Shopping Cart!');
      navigate('/login');
      return;
    }
    if (product) {
      dispatch(addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        qty: 1
      }));
      alert('Successfully added to your cart!');
    }
  };

  const handleToggleWishlist = async () => {
    if (!product) return;
    if (!user) {
      alert('Please log in to save items to your Wishlist!');
      navigate('/login');
      return;
    }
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
        console.error('Wishlist sync error:', err);
      }
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please log in to submit a product review.');
      return;
    }
    if (!comment.trim()) {
      setReviewError('Please enter a review comment.');
      return;
    }

    setSubmittingReview(true);
    setReviewError('');

    try {
      const res = await fetch(`/api/products/${id}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({ rating, comment })
      });

      const data = await res.json();

      if (res.ok) {
        setProduct(data.product);
        setComment('');
        setRating(5);
        alert('Thank you! Your review has been published.');
      } else {
        setReviewError(data.message || 'Failed to submit review');
      }
    } catch (err) {
      setReviewError('Server error while submitting review.');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <div style={{ textAlign: 'center', margin: '100px', color: '#f97316' }}>Loading Product...</div>;
  if (!product) return <div style={{ textAlign: 'center', margin: '100px', color: '#ef4444' }}>Product Not Found</div>;

  return (
    <div className="product-detail-wrapper" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      
      {/* Breadcrumb Navigation */}
      <div style={{ color: '#a1a1aa', marginBottom: '20px', fontSize: '0.95rem' }}>
        <Link to="/" style={{ color: '#f97316' }}>Home</Link> / <Link to="/shop" style={{ color: '#f97316' }}>Shop</Link> / {product.category} / <span style={{ color: '#fff' }}>{product.name}</span>
      </div>

      <div className="product-detail">
        {/* Left Side: Image */}
        <div className="detail-image-container">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="detail-image" 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=800';
            }}
          />
        </div>

        {/* Right Side: Information Block */}
        <div className="detail-info">
          
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{product.name}</h2>

          {/* Ratings & Reviews Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
            <span className="rating-summary-badge">
              ★ {product.ratings ? product.ratings.toFixed(1) : 'New'}
            </span>
            <span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>
              ({product.numReviews || 0} {product.numReviews === 1 ? 'customer review' : 'customer reviews'})
            </span>
          </div>

          <p className="detail-price" style={{ fontSize: '2.3rem', margin: '15px 0' }}>₹{product.price.toFixed(2)}</p>

          {/* Description */}
          <div style={{ marginBottom: '25px' }}>
            <h4 style={{ color: '#fff', marginBottom: '10px' }}>Product Description</h4>
            <p style={{ color: '#a1a1aa', lineHeight: '1.8' }}>{product.description}</p>
          </div>

          {/* Cart & Wishlist Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <button onClick={handleAddToCart} className="btn" style={{ flexGrow: '1', padding: '16px', fontSize: '1.1rem' }}>
              Add to Shopping Cart
            </button>
            <button 
              onClick={handleToggleWishlist} 
              className="btn" 
              style={{ 
                background: isFavorited ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.05)', 
                borderColor: isFavorited ? '#ef4444' : 'rgba(255, 255, 255, 0.1)',
                color: isFavorited ? '#ef4444' : '#fff',
                padding: '16px 24px', 
                fontSize: '1.1rem' 
              }}
            >
              {isFavorited ? '❤️ Favorited' : '🤍 Add to Wishlist'}
            </button>
          </div>
          
          <p style={{ marginTop: '20px', color: product.stock > 0 ? '#10b981' : '#ef4444', fontWeight: '600' }}>
            {product.stock > 0 ? `● In Stock (${product.stock} units available)` : `● Temporarily Out of Stock`}
          </p>

        </div>
      </div>

      {/* Customer Ratings & Reviews Section */}
      <div className="reviews-container">
        <h3 style={{ fontSize: '1.8rem', color: '#fafafa', marginBottom: '10px' }}>
          Customer Reviews & Ratings
        </h3>

        <div className="reviews-grid">
          {/* Reviews List */}
          <div>
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((rev, idx) => (
                <div key={rev._id || idx} className="review-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="review-user">{rev.name}</span>
                    <span className="review-date">{new Date(rev.createdAt || Date.now()).toLocaleDateString()}</span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '2px', color: '#f59e0b', fontSize: '14px', marginBottom: '10px' }}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>{star <= rev.rating ? '★' : '☆'}</span>
                    ))}
                  </div>

                  <p style={{ color: '#d4d4d8', lineHeight: '1.6', fontSize: '0.95rem' }}>{rev.comment}</p>
                </div>
              ))
            ) : (
              <div style={{ padding: '30px 20px', background: '#09090b', borderRadius: '12px', textAlign: 'center', color: '#71717a' }}>
                No reviews submitted for this product yet. Be the first to leave a review!
              </div>
            )}
          </div>

          {/* Write a Review Form */}
          <div className="review-form">
            <h4 style={{ fontSize: '1.3rem', color: '#fafafa', marginBottom: '15px' }}>
              Write a Review
            </h4>

            {user ? (
              <form onSubmit={handleReviewSubmit}>
                {reviewError && (
                  <div style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', padding: '10px 14px', borderRadius: '8px', marginBottom: '15px', fontSize: '0.9rem' }}>
                    {reviewError}
                  </div>
                )}

                <label style={{ display: 'block', color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '6px' }}>
                  Select Rating:
                </label>

                <div className="star-rating-input">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`star-option ${(hoverRating || rating) >= star ? 'selected' : ''}`}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <label style={{ display: 'block', color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '6px' }}>
                  Your Comments:
                </label>
                <textarea
                  rows="4"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="What did you like or dislike about this product?"
                  style={{
                    width: '100%',
                    padding: '12px',
                    background: '#18181b',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                    color: '#fff',
                    outline: 'none',
                    fontFamily: 'inherit',
                    marginBottom: '15px'
                  }}
                  required
                />

                <button type="submit" className="btn" disabled={submittingReview} style={{ width: '100%', padding: '12px' }}>
                  {submittingReview ? 'Submitting...' : 'Submit Customer Review'}
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px', color: '#a1a1aa' }}>
                Please <Link to="/login" style={{ color: '#f97316', fontWeight: '600' }}>Log In</Link> to post a customer review.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
