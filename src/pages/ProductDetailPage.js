import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useProducts from '../hooks/useProducts';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const REVIEWS_KEY = 'product_reviews';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { getProductById } = useProducts();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewError, setReviewError] = useState('');
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlist();
  const [cartMsg, setCartMsg] = useState('');
  const [reviewLikes, setReviewLikes] = useState({});
  const [likeCounts, setLikeCounts] = useState({});

  // Load product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to load product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, getProductById]);

  // Load reviews from localStorage
  useEffect(() => {
    const allReviews = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
    setReviews(allReviews[id] || []);
  }, [id]);

  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setReviewForm(prev => ({ ...prev, [name]: value }));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setReviewError('');
    if (!reviewForm.comment.trim()) {
      setReviewError('Please enter a comment.');
      return;
    }
    const newReview = {
      username: user?.username || 'Anonymous',
      rating: Number(reviewForm.rating),
      comment: reviewForm.comment,
      date: new Date().toISOString(),
    };
    const allReviews = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
    const productReviews = allReviews[id] || [];
    allReviews[id] = [newReview, ...productReviews];
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(allReviews));
    setReviews(allReviews[id]);
    setReviewForm({ rating: 5, comment: '' });
  };

  const handleAddToCart = () => {
    addToCart(product, 1);
    setCartMsg('Added to cart!');
    setTimeout(() => setCartMsg(''), 1500);
  };

  const wishlisted = product ? isWishlisted(product.id) : false;
  const handleWishlist = () => {
    if (!product) return;
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // Like/dislike handler
  const handleLike = (idx) => {
    setReviewLikes(prev => ({ ...prev, [idx]: prev[idx] === 'like' ? undefined : 'like' }));
    setLikeCounts(prev => ({
      ...prev,
      [idx]: prev[idx] === undefined ? 1 : prev[idx] === 'like' ? prev[idx] : prev[idx] + 1
    }));
  };
  const handleDislike = (idx) => {
    setReviewLikes(prev => ({ ...prev, [idx]: prev[idx] === 'dislike' ? undefined : 'dislike' }));
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;
  if (!product) return <div className="error-message">Product not found</div>;

  return (
    <div className="product-detail-page">
      <div className="container">
        <div className="product-detail">
          <div className="product-image">
            <img src={product.image} alt={product.title} />
          </div>
          <div className="product-info">
            <h1 className="product-title">{product.title}</h1>
            <p className="product-category">{product.category}</p>
            <div className="product-price">
              ${product.price.toFixed(2)}
              <span className="product-rating">
                {/* Gold filled stars */}
                {Array.from({ length: Math.round(product.rating.rate) }).map((_, i) => (
                  <span key={i} style={{ color: '#FFD700', fontSize: '18px' }}>★</span>
                ))}
                {/* Gold outlined stars (SVG) */}
                {Array.from({ length: 5 - Math.round(product.rating.rate) }).map((_, i) => (
                  <span key={i} style={{ color: '#FFD700', fontSize: '18px', display: 'inline-block', verticalAlign: 'middle' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="none"/>
                    </svg>
                  </span>
                ))}
                <span style={{ color: '#888', fontSize: '13px', marginLeft: 4 }}>
                  ({product.rating.count} reviews)
                </span>
              </span>
            </div>
            <p className="product-description">{product.description}</p>
            <div className="product-actions">
              <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
              <button className="wishlist-btn" onClick={handleWishlist} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {wishlisted ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF3B3B" stroke="#FF3B3B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21C12 21 4 13.36 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.36 16 21 16 21H12Z" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21C12 21 4 13.36 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.36 16 21 16 21H12Z" />
                  </svg>
                )}
                {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
              {cartMsg && <span className="cart-msg">{cartMsg}</span>}
            </div>
          </div>
        </div>
        {/* Reviews Section */}
        <div className="reviews-section">
          <h2>Reviews</h2>
          {reviews.length === 0 && <p>No reviews yet. Be the first to review!</p>}
          {reviews.length > 0 && (
            <ul className="reviews-list">
              {reviews.map((r, idx) => (
                <li key={idx} className="review-item">
                  <div className="review-header">
                    <strong>{r.username}</strong> <span>({new Date(r.date).toLocaleString()})</span>
                    <span className="review-rating">
                      {/* Gold filled stars */}
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <span key={i} style={{ color: '#FFD700', fontSize: '18px' }}>★</span>
                      ))}
                      {/* Gold outlined stars (SVG) */}
                      {Array.from({ length: 5 - r.rating }).map((_, i) => (
                        <span key={i} style={{ color: '#FFD700', fontSize: '18px', display: 'inline-block', verticalAlign: 'middle' }}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="none"/>
                          </svg>
                        </span>
                      ))}
                    </span>
                    {/* Like/Dislike Icons */}
                    <div style={{ display: 'flex', gap: 10, marginLeft: 16 }}>
                      <button key={`like-${idx}`} onClick={() => handleLike(idx)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', borderRadius: 12, padding: '4px 10px', border: '1px solid #e0e0e0', gap: 6 }}>
                        {reviewLikes[idx] === 'like' ? (
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="#222" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-6 0v4"/><path d="M5 15h14a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2H7l-2 9v-7z"/></svg>
                        ) : (
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-6 0v4"/><path d="M5 15h14a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2H7l-2 9v-7z"/></svg>
                        )}
                        <span style={{ fontWeight: 600, fontSize: 16, marginLeft: 2 }}>{likeCounts[idx] || 0}</span>
                      </button>
                      <button key={`dislike-${idx}`} onClick={() => handleDislike(idx)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', borderRadius: 12, padding: '4px 10px', border: '1px solid #e0e0e0', gap: 6 }}>
                        {reviewLikes[idx] === 'dislike' ? (
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="#222" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 15v4a3 3 0 0 0 6 0v-4"/><path d="M19 9H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h12l2-9v7z"/></svg>
                        ) : (
                          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 15v4a3 3 0 0 0 6 0v-4"/><path d="M19 9H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h12l2-9v7z"/></svg>
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="review-comment">{r.comment}</div>
                </li>
              ))}
            </ul>
          )}
          {user ? (
            <form className="review-form" onSubmit={handleReviewSubmit}>
              <h3>Add a Review</h3>
              {reviewError && <div className="error-message">{reviewError}</div>}
              <div className="form-group">
                <label htmlFor="rating">Rating</label>
                <select
                  id="rating"
                  name="rating"
                  value={reviewForm.rating}
                  onChange={handleReviewChange}
                >
                  {[5,4,3,2,1].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="comment">Comment</label>
                <textarea
                  id="comment"
                  name="comment"
                  value={reviewForm.comment}
                  onChange={handleReviewChange}
                  rows={3}
                  required
                />
              </div>
              <button type="submit" className="submit-btn">Submit Review</button>
            </form>
          ) : (
            <p className="auth-link">Please log in to add a review.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;