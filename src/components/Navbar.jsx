import React, { useState } from 'react';
import { ShoppingBag, Sun, Moon, Sparkles, User, ShieldCheck, PhoneCall, Info, Search, Menu, X, Home, MessageSquare, LogIn, ChevronRight } from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  isDarkMode,
  setIsDarkMode,
  currentUser,
  onOpenAuth,
  searchQuery,
  setSearchQuery,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAdmin = currentUser && currentUser.role === 'admin';

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="navbar-wrapper">
        <div className="container">
          <div className="navbar">
            {/* Brand Logo & Name */}
            <div className="nav-brand" onClick={() => handleNavClick('home')}>
              <img src="/logo.png" alt="5star Crackers Logo" className="nav-logo-img" />
              <span className="brand-text">5star crackers</span>
            </div>

            {/* Desktop Search bar */}
            <div className="desktop-search">
              <Search
                size={18}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="text"
                placeholder="Search sparklers, sky shots, flower pots..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'products') setActiveTab('products');
                }}
                className="desktop-search-input"
              />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="desktop-nav">
              <ul className="nav-links">
                <li>
                  <button
                    className={`nav-item-btn ${activeTab === 'home' ? 'active' : ''}`}
                    onClick={() => handleNavClick('home')}
                  >
                    <Sparkles size={16} /> Home
                  </button>
                </li>
                <li>
                  <button
                    className={`nav-item-btn ${activeTab === 'products' ? 'active' : ''}`}
                    onClick={() => handleNavClick('products')}
                  >
                    Products
                  </button>
                </li>
                <li>
                  <button
                    className={`nav-item-btn ${activeTab === 'about' ? 'active' : ''}`}
                    onClick={() => handleNavClick('about')}
                  >
                    <Info size={16} /> About
                  </button>
                </li>
                <li>
                  <button
                    className={`nav-item-btn ${activeTab === 'contact' ? 'active' : ''}`}
                    onClick={() => handleNavClick('contact')}
                  >
                    <PhoneCall size={16} /> Contact
                  </button>
                </li>

                {/* Admin tab is ONLY visible for Admin */}
                {isAdmin && (
                  <li>
                    <button
                      className={`nav-item-btn ${activeTab === 'admin' ? 'active' : ''}`}
                      onClick={() => handleNavClick('admin')}
                      style={{
                        color: 'var(--accent-gold)',
                        background: 'rgba(245, 158, 11, 0.15)',
                        border: '1px solid rgba(245, 158, 11, 0.3)',
                      }}
                    >
                      <ShieldCheck size={16} /> Admin Panel
                    </button>
                  </li>
                )}
              </ul>
            </nav>

            {/* Actions & Utilities */}
            <div className="nav-actions">
              {/* Dark / Light Mode Toggle */}
              <button
                className="icon-btn"
                onClick={() => setIsDarkMode(!isDarkMode)}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle Theme"
              >
                {isDarkMode ? <Sun size={20} color="#f59e0b" /> : <Moon size={20} color="#d97706" />}
              </button>

              {/* My Account / Auth Login (Desktop) */}
              <button
                className="icon-btn desktop-account-btn"
                onClick={() => {
                  if (currentUser) {
                    handleNavClick('account');
                  } else {
                    onOpenAuth();
                  }
                }}
                title={currentUser ? `Account (${currentUser.name})` : 'Login / Sign Up'}
                aria-label="Account"
                style={{
                  borderColor: currentUser ? 'var(--accent-gold)' : undefined,
                  color: currentUser ? 'var(--accent-gold)' : undefined,
                }}
              >
                <User size={20} />
              </button>

              {/* Cart Button with Count Badge */}
              <button
                className="btn-primary nav-cart-btn"
                onClick={onOpenCart}
                aria-label="View Cart"
              >
                <ShoppingBag size={18} />
                <span className="cart-btn-text">Cart</span>
                {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
              </button>

              {/* Mobile Hamburger Toggle Button */}
              <button
                className="icon-btn mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-header">
          <div className="nav-brand" onClick={() => handleNavClick('home')}>
            <img src="/logo.png" alt="5star Logo" style={{ height: '36px' }} />
            <span className="brand-text" style={{ fontSize: '1.25rem' }}>5star crackers</span>
          </div>
          <button
            className="modal-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close Menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Status in Drawer */}
        <div className="mobile-user-card">
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="user-avatar-badge">
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{currentUser.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{currentUser.email}</div>
                  {isAdmin && (
                    <span style={{ fontSize: '0.7rem', background: 'rgba(245,158,11,0.2)', color: 'var(--accent-gold)', padding: '2px 8px', borderRadius: '10px', fontWeight: 700, display: 'inline-block', marginTop: '2px' }}>
                      Admin
                    </span>
                  )}
                </div>
              </div>
              <button
                className="btn-secondary"
                onClick={() => handleNavClick('account')}
                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
              >
                Account
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Welcome, Guest!</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Sign in to track orders & save cart</div>
              </div>
              <button
                className="btn-primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                style={{ padding: '8px 14px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <LogIn size={15} /> Sign In
              </button>
            </div>
          )}
        </div>

        {/* Mobile Search in Drawer */}
        <div style={{ padding: '0 18px 14px' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={17}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              placeholder="Search firecrackers..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'products') setActiveTab('products');
              }}
              className="form-input"
              style={{ paddingLeft: '36px', fontSize: '0.88rem', borderRadius: 'var(--radius-full)' }}
            />
          </div>
        </div>

        {/* Mobile Navigation List */}
        <div className="mobile-nav-list">
          <button
            className={`mobile-nav-btn ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Sparkles size={18} color="var(--accent-gold)" />
              <span>Home</span>
            </div>
            <ChevronRight size={16} color="var(--text-muted)" />
          </button>

          <button
            className={`mobile-nav-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => handleNavClick('products')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShoppingBag size={18} color="var(--accent-gold)" />
              <span>All Crackers</span>
            </div>
            <ChevronRight size={16} color="var(--text-muted)" />
          </button>

          <button
            className={`mobile-nav-btn ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => handleNavClick('about')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Info size={18} color="var(--accent-gold)" />
              <span>About 5star</span>
            </div>
            <ChevronRight size={16} color="var(--text-muted)" />
          </button>

          <button
            className={`mobile-nav-btn ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => handleNavClick('contact')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <PhoneCall size={18} color="var(--accent-gold)" />
              <span>Contact Us</span>
            </div>
            <ChevronRight size={16} color="var(--text-muted)" />
          </button>

          {isAdmin && (
            <button
              className={`mobile-nav-btn ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => handleNavClick('admin')}
              style={{
                background: 'rgba(245, 158, 11, 0.1)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                color: 'var(--accent-gold)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ShieldCheck size={18} color="var(--accent-gold)" />
                <span style={{ fontWeight: 700 }}>Admin Dashboard & POS</span>
              </div>
              <ChevronRight size={16} color="var(--accent-gold)" />
            </button>
          )}
        </div>

        {/* Drawer Footer info */}
        <div className="mobile-drawer-footer">
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ flex: 1, padding: '10px', fontSize: '0.8rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
            >
              <MessageSquare size={15} color="#25D366" /> WhatsApp
            </a>
            <a
              href="tel:+919876543210"
              className="btn-secondary"
              style={{ flex: 1, padding: '10px', fontSize: '0.8rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
            >
              <PhoneCall size={15} color="var(--accent-gold)" /> Call Support
            </a>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            🎆 100% Genuine Sivakasi Fireworks • Safe & Certified
          </div>
        </div>
      </div>

      {/* Modern Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav">
        <button
          className={`bottom-nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => handleNavClick('home')}
        >
          <Home size={20} />
          <span>Home</span>
        </button>

        <button
          className={`bottom-nav-item ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => handleNavClick('products')}
        >
          <ShoppingBag size={20} />
          <span>Crackers</span>
        </button>

        <button
          className="bottom-nav-item bottom-nav-cart"
          onClick={onOpenCart}
        >
          <div style={{ position: 'relative', display: 'inline-flex' }}>
            <ShoppingBag size={22} />
            {cartCount > 0 && <span className="bottom-cart-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </button>

        <button
          className={`bottom-nav-item ${activeTab === 'account' ? 'active' : ''}`}
          onClick={() => {
            if (currentUser) {
              handleNavClick('account');
            } else {
              onOpenAuth();
            }
          }}
        >
          <User size={20} />
          <span>{currentUser ? 'Account' : 'Login'}</span>
        </button>

        {isAdmin && (
          <button
            className={`bottom-nav-item ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => handleNavClick('admin')}
            style={{ color: 'var(--accent-gold)' }}
          >
            <ShieldCheck size={20} />
            <span>Admin</span>
          </button>
        )}
      </nav>
    </>
  );
}
