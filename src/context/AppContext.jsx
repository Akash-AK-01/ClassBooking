import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  // Load initial data from localStorage
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('ponmalar_products');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        name: 'Murukku',
        price: 120,
        category: 'Savory',
        description: 'Crispy traditional South Indian snack made with rice flour and spices',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500',
        inStock: true
      },
      {
        id: 2,
        name: 'Mixture',
        price: 100,
        category: 'Savory',
        description: 'Spicy and crunchy mixture with various ingredients',
        image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500',
        inStock: true
      },
      {
        id: 3,
        name: 'Adhirasam',
        price: 150,
        category: 'Sweet',
        description: 'Traditional sweet made with jaggery and rice flour',
        image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=500',
        inStock: true
      },
      {
        id: 4,
        name: 'Seedai',
        price: 110,
        category: 'Savory',
        description: 'Crispy rice balls seasoned with aromatic spices',
        image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500',
        inStock: true
      },
      {
        id: 5,
        name: 'Thattai',
        price: 90,
        category: 'Savory',
        description: 'Crispy and flaky South Indian crackers',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500',
        inStock: true
      },
      {
        id: 6,
        name: 'Sweet Sev',
        price: 130,
        category: 'Sweet',
        description: 'Sweet vermicelli made with gram flour and sugar',
        image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=500',
        inStock: true
      }
    ];
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('ponmalar_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    const saved = localStorage.getItem('ponmalar_admin');
    return saved === 'true';
  });

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('ponmalar_products', JSON.stringify(products));
  }, [products]);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('ponmalar_cart', JSON.stringify(cart));
  }, [cart]);

  // Save admin status
  useEffect(() => {
    localStorage.setItem('ponmalar_admin', isAdmin.toString());
  }, [isAdmin]);

  // Product Management
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      inStock: true
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedProduct } : p));
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Cart Management
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    products,
    cart,
    isAdmin,
    setIsAdmin,
    addProduct,
    updateProduct,
    deleteProduct,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartCount
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
