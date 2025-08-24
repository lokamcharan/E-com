import { useWishlist } from '../context/WishlistContext';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: '/wishlist' } });
    }
  }, [user, navigate]);
  if (!user) return null;

  return (
    <div className="wishlist-page">
      <div className="container">
        <h2>Your Wishlist</h2>
        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <p>Your wishlist is empty.</p>
            <Link to="/">Go shopping</Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map(item => (
              <div key={item.id} className="wishlist-card">
                <img src={item.image} alt={item.title} className="wishlist-img" />
                <div className="wishlist-info">
                  <h3>{item.title}</h3>
                  <p className="wishlist-price">${item.price.toFixed(2)}</p>
                  <button onClick={() => removeFromWishlist(item.id)} className="remove-btn">Remove</button>
                  <Link to={`/product/${item.id}`} className="view-btn">View</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage; 