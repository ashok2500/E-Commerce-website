import React, { useState } from 'react';
import { ShoppingBag, Eye, Star, Volume2, ShieldCheck, Check, Sparkles } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = (product.images && product.images.length > 0)
    ? product.images
    : ['https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80'];

  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 30;

  const handleAdd = () => {
    const success = onAddToCart(product, qty);
    if (success !== false) {
      setAdded(true);
      setTimeout(() => setAdded(false), 1200);
    }
  };

  return (
    <div className="product-card fade-in">
      {/* Top Badges */}
      <div className="badge-top-left">
        {product.isBestSeller && (
          <span className="badge-pill badge-bestseller">★ Best Seller</span>
        )}
        <span className="badge-pill badge-discount">{discountPercent}% OFF</span>
      </div>

      {/* Image Gallery Area */}
      <div className="product-img-wrapper">
        <img
          src={images[currentImageIndex] || images[0]}
          alt={product.name}
          className="product-img"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* Multi-image indicator dots (if 2 or 3 images exist) */}
        {images.length > 1 && (
          <div
            style={{
              position: 'absolute',
              bottom: '8px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '6px',
              zIndex: 2,
              background: 'rgba(0, 0, 0, 0.5)',
              padding: '3px 8px',
              borderRadius: '12px',
            }}
          >
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(idx);
                }}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: currentImageIndex === idx ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.5)',
                  padding: 0,
                }}
              />
            ))}
          </div>
        )}

        {/* Quick View Button */}
        <button
          onClick={() => onQuickView(product)}
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            color: '#fff',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid var(--border-color)',
            zIndex: 2,
          }}
          title="Quick View Details"
        >
          <Eye size={17} />
        </button>
      </div>

      {/* Product Information */}
      <div className="product-details">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
          <span className="product-category-tag">{product.category}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {product.pieces || '1 Box'}
          </span>
        </div>

        <h3 className="product-title" title={product.name}>
          {product.name}
        </h3>

        {/* Meta badges: Sound level & Eco */}
        <div className="product-meta-row">
          <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#f59e0b', fontWeight: 600 }}>
            <Star size={13} fill="#f59e0b" /> {product.rating || '4.9'}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
            <Volume2 size={13} /> {product.soundLevel || 'Medium'}
          </span>
          {product.isEcoFriendly && (
            <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#10b981' }}>
              <ShieldCheck size={13} /> Eco
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div style={{ marginBottom: '10px' }}>
          {product.stock > 10 ? (
            <span className="stock-status in-stock">● In Stock ({product.stock} left)</span>
          ) : product.stock > 0 ? (
            <span className="stock-status low-stock">● Only {product.stock} units left!</span>
          ) : (
            <span className="stock-status out-of-stock">● Out of Stock</span>
          )}
        </div>

        {/* Price Row */}
        <div className="product-price-row">
          <span className="current-price">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="original-price">₹{product.originalPrice}</span>
          )}
        </div>

        {/* Action Row: Quantity + Add to Cart */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div className="qty-selector">
            <button
              className="qty-btn"
              onClick={() => setQty(Math.max(1, qty - 1))}
              disabled={qty <= 1}
            >
              -
            </button>
            <span className="qty-display">{qty}</span>
            <button
              className="qty-btn"
              onClick={() => setQty(qty + 1)}
              disabled={qty >= (product.stock || 99)}
            >
              +
            </button>
          </div>

          <button
            className={added ? 'btn-fire' : 'btn-primary'}
            onClick={handleAdd}
            disabled={product.stock <= 0}
            style={{ flex: 1, padding: '9px 12px', fontSize: '0.85rem' }}
          >
            {added ? (
              <>
                <Check size={16} /> Added!
              </>
            ) : (
              <>
                <ShoppingBag size={16} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
