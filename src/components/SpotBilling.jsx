import React, { useState } from 'react';
import { Calculator, Plus, Trash2, Download, Search, Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateInvoicePDF } from '../utils/invoiceGenerator';
import API_BASE from '../utils/api.js';

export default function SpotBilling({ products, onOrderCompleted }) {
  const [selectedItems, setSelectedItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerMobile, setCustomerMobile] = useState('');
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [billingStaff, setBillingStaff] = useState('Counter POS 1');
  const [searchProduct, setSearchProduct] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Add product to bill
  const handleAddItem = (prod) => {
    const existingIndex = selectedItems.findIndex(i => (i._id || i.productId) === (prod._id || prod.productId));
    if (existingIndex > -1) {
      const updated = [...selectedItems];
      updated[existingIndex].quantity += 1;
      updated[existingIndex].total = updated[existingIndex].quantity * updated[existingIndex].price;
      setSelectedItems(updated);
    } else {
      setSelectedItems([
        ...selectedItems,
        {
          _id: prod._id,
          productId: prod._id,
          name: prod.name,
          category: prod.category,
          price: prod.price,
          quantity: 1,
          total: prod.price,
          image: prod.images ? prod.images[0] : '',
        }
      ]);
    }
  };

  // Update item quantity
  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
    } else {
      setSelectedItems(selectedItems.map(i => {
        if ((i._id || i.productId) === id) {
          return { ...i, quantity: newQty, total: newQty * i.price };
        }
        return i;
      }));
    }
  };

  // Remove individual product from bill
  const handleRemoveItem = (id) => {
    setSelectedItems(selectedItems.filter(i => (i._id || i.productId) !== id));
  };

  // Clear all products from active bill
  const handleClearAll = () => {
    setSelectedItems([]);
    setDiscount(0);
    setErrorMsg('');
  };

  const subtotal = selectedItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  const parsedDiscount = Math.min(Number(discount) || 0, subtotal);
  const grandTotal = Math.max(0, subtotal - parsedDiscount);

  // Submit and Generate Spot Invoice without blocking success alerts
  const handleGenerateInvoice = async (e) => {
    e.preventDefault();
    if (selectedItems.length === 0) {
      setErrorMsg('Please add at least one cracker item to generate invoice.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_BASE}/api/orders/spot-billing`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerName || 'Walk-in Customer',
          customerMobile: customerMobile || 'Counter-Sale',
          items: selectedItems,
          discount: parsedDiscount,
          paymentMethod,
          billingStaff,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to create spot invoice');

      // 1. Immediately trigger Invoice PDF download
      await generateInvoicePDF(data.order);

      // 2. Light confetti animation without blocking
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
      } catch (err) {}

      // 3. Immediately reset the active bill for the next customer (no blocking alert shown)
      setSelectedItems([]);
      setCustomerName('');
      setCustomerMobile('');
      setDiscount(0);
      setPaymentMethod('Cash');
      setErrorMsg('');

      if (onOrderCompleted) onOrderCompleted();
    } catch (err) {
      setErrorMsg(err.message || 'Error generating invoice');
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchProduct.toLowerCase()) ||
    p.category.toLowerCase().includes(searchProduct.toLowerCase())
  );

  return (
    <div className="container" style={{ padding: '20px 0' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ fontSize: '1.7rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Calculator size={26} color="var(--accent-gold)" /> Spot Counter Billing (POS)
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: '3px 0 0' }}>
            Fast walk-in billing. Invoices download automatically with zero blocking alerts.
          </p>
        </div>

        {selectedItems.length > 0 && (
          <button
            onClick={handleClearAll}
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              color: '#ef4444',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.85rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <RotateCcw size={15} /> Clear All ({selectedItems.length} Items)
          </button>
        )}
      </div>

      {/* POS Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {/* Left Column: Product Picker */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px' }}>
            Select Crackers to Bill
          </h3>

          {/* Search Input */}
          <div style={{ position: 'relative', marginBottom: '16px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search crackers by name or category..."
              value={searchProduct}
              onChange={(e) => setSearchProduct(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '36px' }}
            />
          </div>

          {/* Product Items List */}
          <div style={{ maxHeight: '480px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredProducts.map((p) => (
              <div
                key={p._id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{p.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {p.category} • Stock: {p.stock}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: '0.95rem' }}>₹{p.price}</span>
                  <button
                    className="btn-primary"
                    onClick={() => handleAddItem(p)}
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  >
                    + Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Active Bill & Instant PDF Generator */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
              Current Walk-in Invoice ({selectedItems.length} Items)
            </h3>
            {selectedItems.length > 0 && (
              <button
                onClick={handleClearAll}
                style={{ background: 'transparent', color: '#ef4444', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Trash2 size={14} /> Clear All
              </button>
            )}
          </div>

          {errorMsg && (
            <div style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', padding: '8px 12px', borderRadius: '6px', fontSize: '0.85rem', marginBottom: '12px' }}>
              {errorMsg}
            </div>
          )}

          {/* Customer info */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Customer Name</label>
              <input
                type="text"
                placeholder="Walk-in Customer"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="form-input"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              />
            </div>
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Mobile No</label>
              <input
                type="tel"
                placeholder="Optional"
                value={customerMobile}
                onChange={(e) => setCustomerMobile(e.target.value)}
                className="form-input"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              />
            </div>
          </div>

          {/* Items Table in Bill */}
          <div style={{ flex: 1, maxHeight: '250px', overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '8px', marginBottom: '14px', background: 'var(--bg-tertiary)' }}>
            {selectedItems.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '35px 10px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                No items added yet. Click "+ Add" on cracker products to build the bill.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {selectedItems.map((item) => (
                  <div key={item._id || item.productId} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem', padding: '6px 4px', borderBottom: '1px dashed var(--border-color)' }}>
                    <div style={{ flex: 1, minWidth: 0, paddingRight: '8px' }}>
                      <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>₹{item.price} × {item.quantity} = ₹{item.total}</div>
                    </div>

                    <div className="qty-selector" style={{ transform: 'scale(0.85)' }}>
                      <button className="qty-btn" onClick={() => handleUpdateQty(item._id || item.productId, item.quantity - 1)}>-</button>
                      <span className="qty-display">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => handleUpdateQty(item._id || item.productId, item.quantity + 1)}>+</button>
                    </div>

                    <span style={{ fontWeight: 700, minWidth: '55px', textAlign: 'right' }}>₹{item.total}</span>

                    {/* Prominent Remove Option for 1 product */}
                    <button
                      onClick={() => handleRemoveItem(item._id || item.productId)}
                      style={{ background: 'transparent', color: '#ef4444', padding: '5px 8px', marginLeft: '6px', borderRadius: '4px' }}
                      title="Remove product from bill"
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Payment Method & Custom Discount */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Payment Method *</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="form-select"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              >
                <option value="Cash">💵 Cash</option>
                <option value="GPay">📱 GPay / UPI</option>
                <option value="Card">💳 Credit/Debit Card</option>
              </select>
            </div>

            <div>
              <label className="form-label" style={{ fontSize: '0.8rem' }}>Special Discount (₹)</label>
              <input
                type="number"
                min="0"
                max={subtotal}
                placeholder="0"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
                className="form-input"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              />
            </div>
          </div>

          {/* Summary */}
          <div style={{ background: 'var(--bg-tertiary)', padding: '12px 14px', borderRadius: 'var(--radius-md)', marginBottom: '14px', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span>Delivery Charge:</span>
              <span style={{ color: '#10b981' }}>₹0.00 (Counter Spot)</span>
            </div>
            {parsedDiscount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', color: '#16a34a' }}>
                <span>Discount:</span>
                <span>-₹{parsedDiscount}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)', borderTop: '1px solid var(--border-color)', paddingTop: '6px' }}>
              <span>Net Total:</span>
              <span style={{ color: 'var(--accent-gold)' }}>₹{grandTotal}</span>
            </div>
          </div>

          {/* Action: Generate & Auto-Download PDF */}
          <button
            className="btn-primary"
            onClick={handleGenerateInvoice}
            disabled={loading || selectedItems.length === 0}
            style={{ width: '100%', padding: '12px', fontSize: '0.95rem' }}
          >
            <Download size={18} />
            {loading ? 'Generating & Downloading PDF...' : `Generate & Print Spot Invoice PDF (₹${grandTotal})`}
          </button>
        </div>
      </div>
    </div>
  );
}
