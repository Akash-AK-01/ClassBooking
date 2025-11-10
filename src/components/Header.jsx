import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Home, Package } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Header.css';

const Header = () => {
  const { getCartCount, isAdmin } = useApp();
  const location = useLocation();
  const cartCount = getCartCount();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🥜</span>
          <span className="logo-text">PonmalarSnacks</span>
        </Link>

        <nav className="nav">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            <Home size={20} />
            <span>Home</span>
          </Link>

          <Link
            to="/products"
            className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
          >
            <Package size={20} />
            <span>Products</span>
          </Link>

          {isAdmin && (
            <Link
              to="/admin"
              className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
            >
              <User size={20} />
              <span>Admin</span>
            </Link>
          )}

          <Link
            to="/cart"
            className={`nav-link cart-link ${location.pathname === '/cart' ? 'active' : ''}`}
          >
            <div className="cart-icon-wrapper">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </div>
            <span>Cart</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
