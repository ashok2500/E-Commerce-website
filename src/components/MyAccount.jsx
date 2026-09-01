import React, { useState, useEffect } from 'react';
import { User, Package, Download, Truck, Calendar, MapPin, Phone, Mail, LogOut, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { generateInvoicePDF } from '../utils/invoiceGenerator';
import API_BASE from '../utils/api.js';

export default function MyAccount({ currentUser, onLogout }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserOrders();
  }, [currentUser]);

  const fetchUserOrders = async () => {
    if (!currentUser) return;
    setLoading(true);
    try {
      const identifier = currentUser.email || currentUser.mobile;
      const res = await fetch(`${API_BASE}/api/orders/my-orders?identifier=${encodeURIComponent(identifier)}`);
      const data = await res.json();
      if (res.ok) {
        setOrders(data);
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return <span className="status-badge status-pending">● Order Pending</span>;
      case 'Confirmed':
        return <span className="status-badge status-confirmed">● Order Confirmed</span>;
      case 'Shipped':
        return <span className="status-badge status-shipped">● Shipped via Express Cargo</span>;
      case 'Out for Delivery':
        return <span className="status-badge status-shipped">● Out for Delivery</span>;
      case 'Delivered':
      case 'Completed':
        return <span className="status-badge status-delivered">✔ Delivered / Completed</span>;
      default:
        return <span className="status-badge status-pending">{status}</span>;
    }
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      {/* Account Profile Header */}
      <div
        className="glass-card"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          marginBottom: '32px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'var(--gradient-gold)',
              color: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 800,
            }}
          >
            {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>
              {currentUser?.name || 'Customer Profile'}
            </h2>
            <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Mail size={14} /> {currentUser?.email}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Phone size={14} /> {currentUser?.mobile}
              </span>
            </div>
          </div>
        </div>

        <button className="btn-secondary" onClick={onLogout} style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      {/* Orders Section Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
        <Package size={22} color="var(--accent-gold)" />
        <h3 style={{ fontSize: '1.3rem', margin: 0 }}>My Order History ({orders.length})</h3>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px', color: 'var(--text-muted)' }}>
          Loading your order history...
        </div>
      ) : orders.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <Package size={56} style={{ opacity: 0.3, margin: '0 auto 16px' }} />
          <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>No orders found</h4>
          <p style={{ fontSize: '0.9rem' }}>You have not placed any cracker orders yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {orders.map((order) => (
            <div key={order._id || order.orderNumber} className="glass-card fade-in">
              {/* Order Card Top Bar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  borderBottom: '1px solid var(--border-color)',
                  paddingBottom: '14px',
                  marginBottom: '16px',
                }}
              >
                <div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-gold)' }}>
                    {order.orderNumber}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                    <Calendar size={13} />
                    {order.createdAt ? new Date(order.createdAt).toLocaleString('en-IN') : 'Recent'}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {getStatusBadge(order.deliveryStatus)}
                  <button
                    className="btn-outline-gold"
                    onClick={() => generateInvoicePDF(order)}
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  >
                    <Download size={15} /> Download Invoice PDF
                  </button>
                </div>
              </div>

              {/* Items List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.9rem',
                      padding: '6px 0',
                    }}
                  >
                    <div>
                      <strong style={{ color: 'var(--text-primary)' }}>{item.name}</strong>
                      <span style={{ color: 'var(--text-muted)', marginLeft: '8px' }}>
                        ({item.category}) × {item.quantity}
                      </span>
                    </div>
                    <span style={{ fontWeight: 600 }}>₹{item.total || (item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Summary Footer */}
              <div
                style={{
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <div>
                  Payment: <strong>{order.paymentMethod || 'COD'}</strong> ({order.paymentStatus || 'Pending'})
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Total: <span style={{ color: 'var(--accent-gold)' }}>₹{order.grandTotal}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
