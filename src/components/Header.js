import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useState } from 'react';
import jiraLogo from '../assets/icons8-jira-48.png';
import './Header.css';

const Header = () => {
  const { user, token, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [showWishlistDropdown, setShowWishlistDropdown] = useState(false);
  const [headerSearch, setHeaderSearch] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleHeaderSearch = (e) => {
    setHeaderSearch(e.target.value);
  };

  const handleHeaderSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/?q=${encodeURIComponent(headerSearch)}`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">
            <img src={jiraLogo} alt="Logo" className="logo-img" />
          </Link>
        </div>
        <form className="search-bar" onSubmit={handleHeaderSearchSubmit}>
          <input
            type="text"
            placeholder="Search products..."
            value={headerSearch}
            onChange={handleHeaderSearch}
          />
        </form>
        <nav className="nav">
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/ai-tool">🤖 AI Tools</Link>
            </li>
            {token ? (
              <>
                <li>
                  <span>Welcome, {user?.username}</span>
                </li>
                <li>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login">Login</Link>
                </li>
                <li>
                  <Link to="/register">Register</Link>
                </li>
              </>
            )}
            <li
              className="wishlist-nav-item"
              onMouseEnter={() => setShowWishlistDropdown(true)}
              onMouseLeave={() => setShowWishlistDropdown(false)}
            >
              <Link to="/wishlist" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                {wishlist.length > 0 ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF3B3B" stroke="#FF3B3B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="wishlist-icon">
                    <path d="M12 21C12 21 4 13.36 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.36 16 21 16 21H12Z" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="wishlist-icon">
                    <path d="M12 21C12 21 4 13.36 4 8.5C4 5.42 6.42 3 9.5 3C11.24 3 12.91 3.81 14 5.08C15.09 3.81 16.76 3 18.5 3C21.58 3 24 5.42 24 8.5C24 13.36 16 21 16 21H12Z" />
                  </svg>
                )}
                <span className="wishlist-label">Wishlist</span>
              </Link>
              {showWishlistDropdown && wishlist.length > 0 && (
                <div className="wishlist-dropdown">
                  <ul className="wishlist-dropdown-list">
                    {wishlist.slice(0, 5).map(item => (
                      <li key={item.id} className="wishlist-dropdown-item">
                        <img src={item.image} alt={item.title} width={32} height={32} className="wishlist-dropdown-img" />
                        <span className="wishlist-dropdown-title">{item.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="wishlist-dropdown-footer">
                    <Link to="/wishlist" onClick={() => setShowWishlistDropdown(false)} className="wishlist-dropdown-link">
                      View Wishlist
                    </Link>
                  </div>
                </div>
              )}
            </li>
            <li
              className="cart-nav-item"
              onMouseEnter={() => setShowCartDropdown(true)}
              onMouseLeave={() => setShowCartDropdown(false)}
            >
              <Link to="/cart">
                <i className="fas fa-shopping-cart"></i>
                <span className="cart-label">Cart</span>
              </Link>
              {showCartDropdown && cart.length > 0 && (
                <div className="cart-dropdown">
                  <ul className="cart-dropdown-list">
                    {cart.slice(0, 5).map(item => (
                      <li key={item.id} className="cart-dropdown-item">
                        <img src={item.image} alt={item.title} width={32} height={32} className="cart-dropdown-img" />
                        <span className="cart-dropdown-title">{item.title}</span>
                        <span className="cart-dropdown-qty">x{item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="cart-dropdown-footer">
                    <Link to="/cart" onClick={() => setShowCartDropdown(false)} className="cart-dropdown-link">
                      View Cart
                    </Link>
                  </div>
                </div>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;