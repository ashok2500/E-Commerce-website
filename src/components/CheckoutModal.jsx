import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Download, ShoppingBag, Truck, ShieldCheck, Sparkles, CreditCard, DollarSign, Lock, LogIn } from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateInvoicePDF } from '../utils/invoiceGenerator';
import API_BASE from '../utils/api.js';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  currentUser,
  onOrderSuccess,
  onOpenAuth,
}) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    pincode: '',
    paymentMethod: 'COD',
  });

  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync user info into form if logged in
  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: currentUser.name || prev.name || '',
        mobile: currentUser.mobile || prev.mobile || '',
        email: currentUser.email || prev.email || '',
        address: currentUser.address || prev.address || '',
        pincode: currentUser.pincode || prev.pincode || '',
      }));
    }
  }, [currentUser, isOpen]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = 50; // Flat ₹50 delivery charge
  const grandTotal = subtotal + deliveryCharge;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMessage('');
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      setErrorMessage('Please log in or register before placing an order.');
      if (onOpenAuth) onOpenAuth();
      return;
    }
    if (!formData.name || !formData.mobile || !formData.address || !formData.pincode) {
      setErrorMessage('Please fill out all delivery fields (Name, Mobile, Address, PIN Code).');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch(`${API_BASE}/api/orders/place`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            name: formData.name,
            mobile: formData.mobile,
            email: formData.email,
            address: formData.address,
            pincode: formData.pincode,
            paymentMethod: formData.paymentMethod,
          },
          items: cartItems,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      setPlacedOrder(data.order);

      // Trigger Festive Fireworks Confetti
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#e11d48', '#10b981', '#fbbf24', '#8b5cf6'],
        });
      } catch {
        // Confetti fallback
      }

      // Automatically download the official Invoice PDF as requested
      setTimeout(() => {
        generateInvoicePDF(data.order);
      }, 600);

      onOrderSuccess();
    } catch (err) {
      setErrorMessage(err.message || 'Error communicating with server');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadAgain = () => {
    if (placedOrder) {
      generateInvoicePDF(placedOrder);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--accent-gold)" />
            <h3 style={{ fontSize: '1.2rem', margin: 0 }}>
              {placedOrder ? 'Order Confirmed!' : 'Delivery & Checkout'}
            </h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {placedOrder ? (
            /* Order Success View */
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <div
                style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.15)',
                  color: 'var(--accent-green)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <CheckCircle size={40} />
              </div>

              <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }}>
                🎉 Order Placed Successfully!
              </h2>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '16px' }}>
                Thank you for choosing <strong>5star crackers</strong>. Your invoice PDF is downloaded automatically.
              </p>

              <div
                style={{
                  background: 'var(--bg-tertiary)',
                  padding: '16px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  textAlign: 'left',
                  marginBottom: '20px',
                  fontSize: '0.9rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Order Reference No:</span>
                  <strong>{placedOrder.orderNumber}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Customer Name:</span>
                  <span>{placedOrder.customer.name}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Delivery Address:</span>
                  <span>{placedOrder.customer.address}, PIN: {placedOrder.customer.pincode}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '8px', marginTop: '6px' }}>
                  <span style={{ fontWeight: 700 }}>Total Amount Paid/Due:</span>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 800 }}>₹{placedOrder.grandTotal}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-primary" onClick={handleDownloadAgain}>
                  <Download size={18} /> Download Invoice PDF Again
                </button>
                <button className="btn-secondary" onClick={onClose}>
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : !currentUser ? (
            /* Login Required View */
            <div style={{ textAlign: 'center', padding: '36px 16px' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(245, 158, 11, 0.15)',
                  color: 'var(--accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <Lock size={32} />
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '8px' }}>
                Login Required to Order
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px', maxWidth: '380px', margin: '0 auto 24px' }}>
                Please sign in or create an account to proceed to delivery checkout and complete your order.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button
                  className="btn-primary"
                  onClick={() => {
                    onClose();
                    if (onOpenAuth) onOpenAuth();
                  }}
                  style={{ padding: '12px 24px' }}
                >
                  <LogIn size={18} /> Sign In / Register
                </button>
                <button className="btn-secondary" onClick={onClose} style={{ padding: '12px 20px' }}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            /* Checkout Form View */
            <form onSubmit={handlePlaceOrder}>
              {errorMessage && (
                <div
                  style={{
                    background: 'rgba(239, 68, 68, 0.15)',
                    border: '1px solid #ef4444',
                    color: '#ef4444',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.85rem',
                    marginBottom: '16px',
                  }}
                >
                  {errorMessage}
                </div>
              )}

              {/* Customer Delivery Details */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Mobile Number *</label>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    placeholder="Enter Mobile no"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address (For Invoice & Updates)</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Complete Delivery Address *</label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  placeholder="Door No, Street Name, Landmark, City/District"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-textarea"
                />
              </div>

              <div className="form-group">
                <label className="form-label">PIN Code *</label>
                <input
                  type="text"
                  name="pincode"
                  required
                  placeholder="Enter Pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              {/* Bill Summary Table */}
              <div
                style={{
                  background: 'var(--bg-tertiary)',
                  padding: '14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  margin: '16px 0 20px',
                  fontSize: '0.85rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Items Subtotal:</span>
                  <span>₹{subtotal}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Delivery Fee:</span>
                  <span style={{ color: 'var(--accent-gold)' }}>₹{deliveryCharge}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 800,
                    fontSize: '1.1rem',
                    color: 'var(--text-primary)',
                    borderTop: '1px dashed var(--border-color)',
                    paddingTop: '8px',
                  }}
                >
                  <span>Grand Total:</span>
                  <span style={{ color: 'var(--accent-gold)' }}>₹{grandTotal}</span>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
                style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
              >
                {loading ? 'Processing Order...' : `Place Order & Download Invoice PDF (₹${grandTotal})`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
