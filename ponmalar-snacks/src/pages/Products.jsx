import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Products.css';

const Products = () => {
  const { products, addToCart, cart } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addedProducts, setAddedProducts] = useState({});

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProducts({ ...addedProducts, [product.id]: true });
    setTimeout(() => {
      setAddedProducts({ ...addedProducts, [product.id]: false });
    }, 2000);
  };

  const isInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Delicious Snacks</h1>
        <p>Choose from our wide variety of traditional South Indian snacks</p>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              {isInCart(product.id) && (
                <div className="in-cart-badge">In Cart</div>
              )}
            </div>
            <div className="product-details">
              <div className="product-header">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-category">{product.category}</span>
              </div>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">₹{product.price}</span>
                <button
                  className={`add-to-cart-btn ${addedProducts[product.id] ? 'added' : ''}`}
                  onClick={() => handleAddToCart(product)}
                  disabled={addedProducts[product.id]}
                >
                  {addedProducts[product.id] ? (
                    <>
                      <Check size={18} /> Added
                    </>
                  ) : (
                    <>
                      <Plus size={18} /> Add to Cart
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="no-products">
          <p>No products found in this category</p>
        </div>
      )}
    </div>
  );
};

export default Products;
