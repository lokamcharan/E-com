import { Link, useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { isWishlisted, addToWishlist, removeFromWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();
  // Calculate rounded rating (0-5)
  const roundedRating = Math.round(product.rating.rate);
  const wishlisted = isWishlisted(product.id);

  const handleWishlist = (e) => {
    e.preventDefault(); // Prevent navigating to product detail
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleCardClick = (e) => {
    if (!user) {
      e.preventDefault();
      navigate('/login', { state: { from: `/product/${product.id}` } });
    }
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} onClick={handleCardClick}>
        <div className="product-image" style={{ position: 'relative' }}>
          <img src={product.image} alt={product.title} />
          <button
            className="wishlist-heart-btn"
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            style={{ position: 'absolute', top: 10, right: 10, background: 'none', border: 'none', cursor: 'pointer', zIndex: 2 }}
          >
            {wishlisted ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF3B3B" stroke="#FF3B3B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21C12 21 4 13.36 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.36 16 21 16 21H12Z" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21C12 21 4 13.36 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.36 16 21 16 21H12Z" />
              </svg>
            )}
          </button>
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-category">{product.category}</p>
          <div className="product-price-rating">
            <span className="price">₹{product.price.toFixed(2)}</span>
            <span className="rating">
              {/* Gold filled stars */}
              {Array.from({ length: roundedRating }).map((_, i) => (
                <span key={i} style={{ color: '#FFD700', fontSize: '16px' }}>★</span>
              ))}
              {/* Gold outlined stars (SVG) */}
              {Array.from({ length: 5 - roundedRating }).map((_, i) => (
                <span key={i} style={{ color: '#FFD700', fontSize: '16px', display: 'inline-block', verticalAlign: 'middle' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="none"/>
                  </svg>
                </span>
              ))}
              <span style={{ color: '#888', fontSize: '13px', marginLeft: 4 }}>
                ({product.rating.count} reviews)
              </span>
            </span>
          </div>
        </div>
      </Link>
      {/* <button className="add-to-cart-btn">Add to Cart</button> */}
    </div>
  );
};

export default ProductCard;