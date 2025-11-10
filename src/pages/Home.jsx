import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Home.css';

const Home = () => {
  const { products } = useApp();
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="highlight">PonmalarSnacks</span>
          </h1>
          <p className="hero-subtitle">
            Authentic South Indian snacks made with love and tradition
          </p>
          <Link to="/products" className="cta-button">
            Shop Now <ArrowRight size={20} />
          </Link>
        </div>
        <div className="hero-image">
          <div className="floating-emoji">🥜</div>
          <div className="floating-emoji">🌶️</div>
          <div className="floating-emoji">🍬</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">✨</div>
          <h3>Premium Quality</h3>
          <p>Made with finest ingredients</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏠</div>
          <h3>Homemade</h3>
          <p>Traditional recipes</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Fresh Delivery</h3>
          <p>Direct to your door</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <h2 className="section-title">Featured Snacks</h2>
        <div className="featured-grid">
          {featuredProducts.map(product => (
            <div key={product.id} className="featured-card">
              <div className="featured-image">
                <img src={product.image} alt={product.name} />
                <span className="featured-badge">
                  <Star size={14} fill="currentColor" />
                  Featured
                </span>
              </div>
              <div className="featured-info">
                <h3>{product.name}</h3>
                <p className="featured-category">{product.category}</p>
                <div className="featured-footer">
                  <span className="featured-price">₹{product.price}</span>
                  <Link to="/products" className="featured-link">
                    View All <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <h2 className="section-title">About PonmalarSnacks</h2>
        <p className="about-text">
          We bring you the authentic taste of South Indian snacks, crafted with traditional recipes
          passed down through generations. Every snack is made fresh with premium quality ingredients,
          ensuring you get the perfect blend of taste and nutrition.
        </p>
        <div className="about-stats">
          <div className="stat">
            <div className="stat-number">15+</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="stat">
            <div className="stat-number">100%</div>
            <div className="stat-label">Fresh</div>
          </div>
          <div className="stat">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
