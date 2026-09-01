import React, { useState, useEffect } from 'react';
import API_BASE from './utils/api.js';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import MyAccount from './components/MyAccount';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import ProductDetailModal from './components/ProductDetailModal';
import IntroVideo from './components/IntroVideo';
import FestiveSparkles from './components/FestiveSparkles';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';

export default function App() {
  // 1. Intro Video Splash State (Plays logo.mp4 for 2 seconds borderless)
  const [showIntro, setShowIntro] = useState(true);

  // 2. Theme State (Dark / Light)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('5star_theme');
    return saved ? saved === 'dark' : true;
  });

  // 3. Navigation & Filtering State (spot-billing is inside Admin only)
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'products', 'contact', 'admin', 'account'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // 4. Products & Categories State
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  // 5. Cart State (Persisted in localStorage)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('5star_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 6. User Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('5star_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // 7. Modals State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Theme Sync with Body Class
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('5star_theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      document.body.classList.add('light-theme');
      localStorage.setItem('5star_theme', 'light');
    }
  }, [isDarkMode]);

  // Cart Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('5star_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Initial Fetch Products & Categories
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch(`${API_BASE}/api/products`);
      const data = await res.json();
      if (res.ok) {
        setProducts(data);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/categories`);
      const data = await res.json();
      if (res.ok) {
        setCategories(data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  // Pending Cart Item (to auto-add after login if user attempted to add before logging in)
  const [pendingCartItem, setPendingCartItem] = useState(null);

  // Cart Handlers
  const handleAddToCart = (product, quantity = 1) => {
    if (!currentUser) {
      setPendingCartItem({ product, quantity });
      setIsAuthOpen(true);
      return false;
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => (item._id || item.productId) === (product._id || product.productId));
      if (existing) {
        return prev.map((item) =>
          (item._id || item.productId) === (product._id || product.productId)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          _id: product._id,
          productId: product._id,
          name: product.name,
          category: product.category,
          price: product.price,
          quantity: quantity,
          images: product.images,
          pieces: product.pieces,
        },
      ];
    });
    return true;
  };

  const handleUpdateCartQty = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
    } else {
      setCartItems((prev) =>
        prev.map((item) => ((item._id || item.productId) === id ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveCartItem = (id) => {
    setCartItems((prev) => prev.filter((item) => (item._id || item.productId) !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Auth Handlers
  const handleLoginSuccess = (user, token) => {
    setCurrentUser(user);
    localStorage.setItem('5star_user', JSON.stringify(user));
    localStorage.setItem('5star_token', token);

    // Auto add pending cart item if user had clicked Add to Cart prior to logging in
    if (pendingCartItem) {
      const { product, quantity } = pendingCartItem;
      setCartItems((prev) => {
        const existing = prev.find((item) => (item._id || item.productId) === (product._id || product.productId));
        if (existing) {
          return prev.map((item) =>
            (item._id || item.productId) === (product._id || product.productId)
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            _id: product._id,
            productId: product._id,
            name: product.name,
            category: product.category,
            price: product.price,
            quantity: quantity,
            images: product.images,
            pieces: product.pieces,
          },
        ];
      });
      setPendingCartItem(null);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('5star_user');
    localStorage.removeItem('5star_token');
    setCartItems([]);
    localStorage.removeItem('5star_cart');
    setActiveTab('home');
  };

  // Category selection navigation
  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setActiveTab('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-container">
      {/* 2-Second Intro Splash Video (Full screen fit & borderless) */}
      {showIntro && <IntroVideo onComplete={() => setShowIntro(false)} />}

      {/* Floating Sparkle Particles Canvas */}
      <FestiveSparkles />

      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Router */}
      <main style={{ flex: 1, position: 'relative', zIndex: 5 }}>
        {loadingProducts && products.length === 0 ? (
          <div style={{ padding: '80px 20px' }}>
            <LoadingSpinner text="Connecting to 5star Fireworks Depot..." />
          </div>
        ) : (
          <>
            {activeTab === 'home' && (
              <Home
                products={products}
                onAddToCart={handleAddToCart}
                onQuickView={(p) => setQuickViewProduct(p)}
                onNavigateProducts={() => {
                  setActiveTab('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onSelectCategory={handleSelectCategory}
                isDarkMode={isDarkMode}
              />
            )}

            {activeTab === 'products' && (
              <Products
                products={products}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                onAddToCart={handleAddToCart}
                onQuickView={(p) => setQuickViewProduct(p)}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            )}

            {activeTab === 'about' && (
              <About
                onExploreProducts={() => {
                  setActiveTab('products');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeTab === 'contact' && (
              <Contact />
            )}

            {activeTab === 'admin' && (
              <AdminPanel
                currentUser={currentUser}
                onOpenAuth={() => setIsAuthOpen(true)}
                products={products}
                onRefreshProducts={fetchProducts}
                categories={categories}
                onAddCategory={(newCat) => {
                  if (!categories.includes(newCat)) {
                    setCategories([...categories, newCat]);
                  }
                }}
              />
            )}

            {activeTab === 'account' && (
              <MyAccount
                currentUser={currentUser}
                onLogout={handleLogout}
              />
            )}
          </>
        )}
      </main>

      {/* Cart Drawer Modal */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onProceedCheckout={() => {
          if (!currentUser) {
            setIsCartOpen(false);
            setIsAuthOpen(true);
          } else {
            setIsCheckoutOpen(true);
          }
        }}
      />

      {/* Checkout & Delivery Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOrderSuccess={() => {
          handleClearCart();
          fetchProducts();
        }}
      />

      {/* Login & OTP Register Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Product Detail Quick View Modal */}
      <ProductDetailModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Footer */}
      <Footer onNavigate={(tab) => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
    </div>
  );
}
