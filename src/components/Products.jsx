import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { Search, Filter, Sparkles, SlidersHorizontal } from 'lucide-react';

export default function Products({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  onQuickView,
  searchQuery,
  setSearchQuery,
}) {
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price_asc', 'price_desc', 'rating'
  const [maxPrice, setMaxPrice] = useState(5000);

  // Filter products
  const filteredProducts = products.filter((prod) => {
    const matchesCategory = selectedCategory === 'All' || prod.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (prod.description && prod.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = prod.price <= maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price_asc') return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'rating') return (b.rating || 5) - (a.rating || 5);
    return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
  });

  return (
    <div className="container fade-in" style={{ padding: '30px 20px 60px' }}>
      {/* Page Title */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
          ★ 100% Genuine Sivakasi Fireworks
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900 }}>
          Explore Our Crackers Catalog
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Certified Green crackers, high-burst multi-sky shots, sparkling fountains & mega family combos.
        </p>
      </div>

      {/* Category Pills Slider */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          overflowX: 'auto',
          paddingBottom: '12px',
          marginBottom: '24px',
        }}
      >
        <button
          className={`btn-secondary ${selectedCategory === 'All' ? 'active' : ''}`}
          onClick={() => onSelectCategory('All')}
          style={{
            whiteSpace: 'nowrap',
            borderRadius: 'var(--radius-full)',
            padding: '8px 18px',
            borderColor: selectedCategory === 'All' ? 'var(--accent-gold)' : undefined,
            color: selectedCategory === 'All' ? 'var(--accent-gold)' : undefined,
            background: selectedCategory === 'All' ? 'rgba(245, 158, 11, 0.15)' : undefined,
          }}
        >
          ✦ All Crackers ({products.length})
        </button>

        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat).length;
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              className={`btn-secondary ${isSelected ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat)}
              style={{
                whiteSpace: 'nowrap',
                borderRadius: 'var(--radius-full)',
                padding: '8px 18px',
                borderColor: isSelected ? 'var(--accent-gold)' : undefined,
                color: isSelected ? 'var(--accent-gold)' : undefined,
                background: isSelected ? 'rgba(245, 158, 11, 0.15)' : undefined,
              }}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Filter & Search Bar */}
      <div
        className="glass-card"
        style={{
          padding: '16px 20px',
          marginBottom: '30px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Search */}
        <div style={{ position: 'relative', flex: '1', minWidth: '220px' }}>
          <Search size={17} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search by cracker name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '38px', fontSize: '0.9rem' }}
          />
        </div>

        {/* Sort Select */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="form-select"
            style={{ padding: '8px 12px', fontSize: '0.85rem', width: 'auto' }}
          >
            <option value="featured">★ Featured & Best Sellers</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Customer Rating</option>
          </select>
        </div>

        {/* Price Slider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '180px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Max: ₹{maxPrice}</span>
          <input
            type="range"
            min="50"
            max="5000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--accent-gold)' }}
          />
        </div>
      </div>

      {/* Products Grid */}
      {sortedProducts.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <Sparkles size={48} style={{ opacity: 0.3, margin: '0 auto 16px' }} />
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '6px' }}>No firecrackers found</h3>
          <p style={{ fontSize: '0.9rem' }}>Try modifying your search or clearing the category filter.</p>
          <button
            className="btn-primary"
            onClick={() => {
              onSelectCategory('All');
              setSearchQuery('');
              setMaxPrice(5000);
            }}
            style={{ marginTop: '16px' }}
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {sortedProducts.map((prod) => (
            <ProductCard
              key={prod._id}
              product={prod}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}
    </div>
  );
}
