import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onProceedCheckout,
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = cartItems.length > 0 ? 50 : 0; // Flat ₹50 delivery charge
  const grandTotal = subtotal + deliveryCharge;

  return (
    <div className="modal-backdrop" onClick={onClose} style={{ justifyContent: 'flex-end', padding: 0 }}>
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          height: '100vh',
          background: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-lg)',
          animation: 'fadeIn 0.25s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cart Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={20} color="var(--accent-gold)" />
            <h3 style={{ fontSize: '1.2rem', margin: 0 }}>
              Shopping Cart ({cartItems.reduce((sum, i) => sum + i.quantity, 0)} Items)
            </h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close Cart">
            <X size={20} />
          </button>
        </div>

        {/* Cart Item List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              <ShoppingBag size={56} style={{ opacity: 0.3, margin: '0 auto 16px' }} />
              <h4 style={{ color: 'var(--text-primary)', marginBottom: '6px' }}>Your cart is empty</h4>
              <p style={{ fontSize: '0.9rem' }}>Add some festive sparkle to your basket!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {cartItems.map((item) => (
                <div
                  key={item._id || item.productId}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    padding: '12px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src={item.images ? item.images[0] : (item.image || '/logo.png')}
                    alt={item.name}
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: 'var(--radius-sm)',
                      objectFit: 'cover',
                      background: 'var(--bg-tertiary)',
                    }}
                  />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginBottom: '4px',
                      }}
                      title={item.name}
                    >
                      {item.name}
                    </h4>
                    <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
                      ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                    </div>
                  </div>

                  {/* Qty changer */}
                  <div className="qty-selector">
                    <button
                      className="qty-btn"
                      style={{ width: '26px', height: '26px' }}
                      onClick={() => onUpdateQty(item._id || item.productId, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="qty-display" style={{ width: '26px', fontSize: '0.85rem' }}>
                      {item.quantity}
                    </span>
                    <button
                      className="qty-btn"
                      style={{ width: '26px', height: '26px' }}
                      onClick={() => onUpdateQty(item._id || item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Item */}
                  <button
                    onClick={() => onRemoveItem(item._id || item.productId)}
                    style={{
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      padding: '6px',
                      borderRadius: '6px',
                    }}
                    title="Remove Item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              <button
                onClick={onClearCart}
                style={{
                  alignSelf: 'flex-end',
                  background: 'transparent',
                  color: 'var(--text-muted)',
                  fontSize: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: '4px',
                }}
              >
                <Trash2 size={13} /> Clear Entire Cart
              </button>
            </div>
          )}
        </div>

        {/* Cart Footer Summary */}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: '20px',
              borderTop: '1px solid var(--border-color)',
              background: 'var(--bg-tertiary)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={15} color="var(--accent-gold)" /> Delivery Charge
              </span>
              <span>₹{deliveryCharge}</span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '18px',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                borderTop: '1px dashed var(--border-color)',
                paddingTop: '10px',
              }}
            >
              <span>Total Amount</span>
              <span style={{ color: 'var(--accent-gold)' }}>₹{grandTotal}</span>
            </div>

            <button
              className="btn-primary"
              onClick={() => {
                onClose();
                onProceedCheckout();
              }}
              style={{ width: '100%', padding: '12px', fontSize: '1rem' }}
            >
              Proceed to Place Order (₹{grandTotal})
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
