import React, { useState } from 'react';
import { X, Star, Volume2, ShieldCheck, ShoppingBag, Check, AlertTriangle, Sparkles } from 'lucide-react';

export default function ProductDetailModal({ product, onClose, onAddToCart }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const images = (product.images && product.images.length > 0)
    ? product.images
    : ['https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80'];

  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 30;

  const handleAdd = () => {
    const success = onAddToCart(product, qty);
    if (success !== false) {
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
        onClose();
      }, 1000);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        style={{ maxWidth: '780px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--accent-gold)" />
            <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Product Details</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {/* Left: Images Gallery */}
            <div>
              <div
                style={{
                  height: '260px',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  background: 'var(--bg-tertiary)',
                  marginBottom: '12px',
                  border: '1px solid var(--border-color)',
                }}
              >
                <img
                  src={images[selectedImage] || images[0]}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: 'var(--radius-sm)',
                        overflow: 'hidden',
                        border: selectedImage === idx ? '2px solid var(--accent-gold)' : '1px solid var(--border-color)',
                        padding: 0,
                        opacity: selectedImage === idx ? 1 : 0.6,
                      }}
                    >
                      <img src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Spec & Actions */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span className="product-category-tag">{product.category}</span>
                <span className="badge-pill badge-discount">{discountPercent}% OFF</span>
              </div>

              <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px' }}>
                {product.name}
              </h2>

              {/* Meta row */}
              <div className="product-meta-row" style={{ marginBottom: '14px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: 600 }}>
                  <Star size={15} fill="#f59e0b" /> {product.rating || '4.9'} Rating
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Volume2 size={15} /> Sound: {product.soundLevel || 'Medium'}
                </span>
                {product.isEcoFriendly && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981' }}>
                    <ShieldCheck size={15} /> Eco-Friendly
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="product-price-row" style={{ marginBottom: '14px' }}>
                <span className="current-price" style={{ fontSize: '1.8rem' }}>₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="original-price" style={{ fontSize: '1.1rem' }}>₹{product.originalPrice}</span>
                )}
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  ({product.pieces || '1 Box'})
                </span>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                {product.description}
              </p>

              {/* Safety Precautions Box */}
              <div
                style={{
                  background: 'rgba(245, 158, 11, 0.08)',
                  border: '1px solid rgba(245, 158, 11, 0.25)',
                  borderRadius: 'var(--radius-md)',
                  padding: '10px 14px',
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '0.8rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <AlertTriangle size={18} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Safety First:</strong> Maintain safe distance of 5+ meters after lighting. Always keep water or sand buckets nearby.
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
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
                  style={{ flex: 1, padding: '12px' }}
                >
                  {added ? (
                    <>
                      <Check size={18} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={18} /> Add to Cart (₹{product.price * qty})
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
