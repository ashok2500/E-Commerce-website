import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, Package, ShoppingBag, BarChart3, Calculator, Plus, Edit2, Trash2,
  Download, Search, Filter, Calendar, DollarSign, TrendingUp, CheckCircle, RefreshCw,
  X, Check, CheckSquare, Square, SlidersHorizontal, Upload, Image, FileUp
} from 'lucide-react';
import { generateInvoicePDF } from '../utils/invoiceGenerator';
import SpotBilling from './SpotBilling';
import LoadingSpinner from './LoadingSpinner';
import API_BASE from '../utils/api.js';

export default function AdminPanel({
  currentUser,
  onOpenAuth,
  products,
  onRefreshProducts,
  categories = [],
  onAddCategory,
}) {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'products', 'spot', 'analytics'
  const [orders, setOrders] = useState([]);
  const [orderFilterType, setOrderFilterType] = useState('all'); // 'all', 'online', 'offline_spot'
  const [orderFilterStatus, setOrderFilterStatus] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedOrderIds, setSelectedOrderIds] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Product Add / Edit Modal State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: '',
    stock: 100,
    pieces: '1 Box / 10 Pcs',
    soundLevel: 'Medium',
    description: '',
    image1: '',
    image2: '',
    image3: '',
    isBestSeller: false,
    isEcoFriendly: true,
  });

  // Analytics Filters State (Start Date, End Date, Amount Range)
  const [analyticsPeriod, setAnalyticsPeriod] = useState('all'); // 'today', 'month', 'year', 'all', 'custom'
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);

  const isAdmin = currentUser && currentUser.role === 'admin';

  useEffect(() => {
    if (isAdmin) {
      if (activeTab === 'orders') fetchOrders();
      if (activeTab === 'analytics') fetchAnalytics();
    }
  }, [isAdmin, activeTab, orderFilterType, orderFilterStatus, orderSearch, analyticsPeriod, startDate, endDate, minAmount, maxAmount]);

  // Fetch all orders
  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      let url = `${API_BASE}/api/orders/admin/all?type=${orderFilterType}&status=${orderFilterStatus}&search=${encodeURIComponent(orderSearch)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) {
        setOrders(data);
      }
    } catch (err) {
      console.error('Error fetching admin orders:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  // Fetch analytics data with date range and amount range
  const fetchAnalytics = async () => {
    setLoadingAnalytics(true);
    try {
      let queryParams = new URLSearchParams();
      if (analyticsPeriod !== 'custom') {
        queryParams.append('period', analyticsPeriod);
      }
      if (startDate) queryParams.append('startDate', startDate);
      if (endDate) queryParams.append('endDate', endDate);
      if (minAmount) queryParams.append('minAmount', minAmount);
      if (maxAmount) queryParams.append('maxAmount', maxAmount);

      const res = await fetch(`${API_BASE}/api/analytics?${queryParams.toString()}`);
      const data = await res.json();
      if (res.ok) {
        setAnalyticsData(data);
      }
    } catch (err) {
      console.error('Error fetching analytics:', err);
    } finally {
      setLoadingAnalytics(false);
    }
  };

  // Quick Tick / Mark order status (Toggle to Confirmed / Delivered)
  const handleToggleQuickMark = async (order) => {
    const nextStatus = order.deliveryStatus === 'Delivered' || order.deliveryStatus === 'Completed'
      ? 'Pending'
      : order.deliveryStatus === 'Pending'
      ? 'Confirmed'
      : 'Delivered';

    await handleUpdateStatus(order._id, nextStatus);
  };

  // Update order delivery status
  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`${API_BASE}/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deliveryStatus: newStatus }),
      });
      if (res.ok) {
        fetchOrders();
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // Batch toggle mark selection
  const handleSelectAllOrders = () => {
    if (selectedOrderIds.length === orders.length) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(orders.map(o => o._id));
    }
  };

  const handleSelectOrder = (id) => {
    if (selectedOrderIds.includes(id)) {
      setSelectedOrderIds(selectedOrderIds.filter(i => i !== id));
    } else {
      setSelectedOrderIds([...selectedOrderIds, id]);
    }
  };

  const handleBatchMarkCompleted = async () => {
    for (const id of selectedOrderIds) {
      await handleUpdateStatus(id, 'Delivered');
    }
    setSelectedOrderIds([]);
  };

  // Open Product Create / Edit Modal
  const openProductModal = (prod = null) => {
    if (prod) {
      setEditingProduct(prod);
      setProductForm({
        name: prod.name || '',
        price: prod.price || '',
        originalPrice: prod.originalPrice || '',
        category: prod.category || (categories[0] || 'Sparklers'),
        stock: prod.stock !== undefined ? prod.stock : 100,
        pieces: prod.pieces || '1 Box',
        soundLevel: prod.soundLevel || 'Medium',
        description: prod.description || '',
        image1: prod.images && prod.images[0] ? prod.images[0] : '',
        image2: prod.images && prod.images[1] ? prod.images[1] : '',
        image3: prod.images && prod.images[2] ? prod.images[2] : '',
        isBestSeller: !!prod.isBestSeller,
        isEcoFriendly: prod.isEcoFriendly !== undefined ? !!prod.isEcoFriendly : true,
      });
    } else {
      setEditingProduct(null);
      setProductForm({
        name: '',
        price: '',
        originalPrice: '',
        category: categories[0] || 'Sparklers',
        stock: 100,
        pieces: '1 Box / 10 Pcs',
        soundLevel: 'Medium',
        description: 'Premium high-quality festive firecrackers from Sivakasi with vibrant sparkles, safe ignition, and dazzling light effects.',
        image1: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
        image2: '',
        image3: '',
        isBestSeller: false,
        isEcoFriendly: true,
      });
    }
    setIsProductModalOpen(true);
  };

  // Helper for uploading PNG, JPG, JPEG, WEBP local images via FileReader
  const handleImageFileUpload = (e, slotKey) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, JPEG, WEBP)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvt) => {
      setProductForm(prev => ({
        ...prev,
        [slotKey]: loadEvt.target.result
      }));
    };
    reader.readAsDataURL(file);
  };

  // Save Product (Create or Update)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const finalCategory = (productForm.category || 'Sparklers').trim();

    // Persist new category if not already listed
    if (finalCategory && onAddCategory) {
      onAddCategory(finalCategory);
      try {
        await fetch(`${API_BASE}/api/categories`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: finalCategory }),
        });
      } catch (catErr) {
        console.warn('Category sync:', catErr.message);
      }
    }

    const images = [productForm.image1, productForm.image2, productForm.image3].filter(Boolean);

    const payload = {
      name: productForm.name,
      price: Number(productForm.price),
      originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : Math.round(Number(productForm.price) * 1.35),
      category: finalCategory,
      stock: Number(productForm.stock),
      pieces: productForm.pieces,
      soundLevel: productForm.soundLevel,
      description: productForm.description || 'High quality firecrackers from Sivakasi.',
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80'],
      isBestSeller: productForm.isBestSeller,
      isEcoFriendly: productForm.isEcoFriendly,
    };

    try {
      if (editingProduct) {
        await fetch(`${API_BASE}/api/products/${editingProduct._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch(`${API_BASE}/api/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setIsProductModalOpen(false);
      onRefreshProducts();
    } catch (err) {
      console.error('Error saving product:', err);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this cracker item?')) {
      try {
        await fetch(`${API_BASE}/api/products/${id}`, { method: 'DELETE' });
        onRefreshProducts();
      } catch (err) {
        console.error('Error deleting product:', err);
      }
    }
  };

  // Non-admin Login Prompt
  if (!isAdmin) {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <div className="glass-card" style={{ maxWidth: '480px', margin: '0 auto', padding: '40px 24px' }}>
          <ShieldCheck size={56} color="var(--accent-gold)" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '8px' }}>Admin Access Required</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
            Please log in with the administrator credentials to manage products, view order history, handle spot billing & view analytics.
          </p>
          <div style={{ background: 'var(--bg-tertiary)', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '20px', color: 'var(--text-muted)' }}>
            Admin Credentials: <strong>admin@5starcrackers.com</strong> / <strong>admin123</strong>
          </div>
          <button className="btn-primary" onClick={onOpenAuth} style={{ width: '100%', padding: '12px' }}>
            Sign In as Admin
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '30px 20px' }}>
      {/* Admin Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldCheck size={28} color="var(--accent-gold)" /> 5star Admin Control Panel
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '4px 0 0' }}>
            Store management, online/offline orders, spot billing counter POS & sales analysis.
          </p>
        </div>

        {/* Tab Buttons */}
        <div style={{ display: 'flex', gap: '8px', background: 'var(--bg-tertiary)', padding: '4px', borderRadius: 'var(--radius-md)', flexWrap: 'wrap' }}>
          <button
            className={`nav-item-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <ShoppingBag size={16} /> Manage Orders
          </button>
          <button
            className={`nav-item-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <Package size={16} /> Products ({products.length})
          </button>
          <button
            className={`nav-item-btn ${activeTab === 'spot' ? 'active' : ''}`}
            onClick={() => setActiveTab('spot')}
            style={{ color: activeTab === 'spot' ? 'var(--accent-gold)' : undefined }}
          >
            <Calculator size={16} /> Spot Billing POS
          </button>
          <button
            className={`nav-item-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <BarChart3 size={16} /> Sales Analysis
          </button>
        </div>
      </div>

      {/* ----------------- TAB 1: ORDERS MANAGEMENT (WITH TICK/MARK OPTION) ----------------- */}
      {activeTab === 'orders' && (
        <div className="fade-in">
          {/* Filters Bar */}
          <div
            className="glass-card"
            style={{
              padding: '16px',
              marginBottom: '20px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Search Input */}
            <div style={{ position: 'relative', minWidth: '240px', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search by customer, mobile, or order ID..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="form-input"
                style={{ padding: '8px 12px 8px 36px', fontSize: '0.85rem' }}
              />
            </div>

            {/* Order Type Filter */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Channel:</span>
              <select
                value={orderFilterType}
                onChange={(e) => setOrderFilterType(e.target.value)}
                className="form-select"
                style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }}
              >
                <option value="all">All Channels (Online + Spot)</option>
                <option value="online">🌐 Online Orders Only</option>
                <option value="offline_spot">🏬 Offline Spot Counter Only</option>
              </select>
            </div>

            {/* Delivery Status Filter */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Status:</span>
              <select
                value={orderFilterStatus}
                onChange={(e) => setOrderFilterStatus(e.target.value)}
                className="form-select"
                style={{ padding: '6px 12px', fontSize: '0.85rem', width: 'auto' }}
              >
                <option value="all">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <button className="icon-btn" onClick={fetchOrders} title="Refresh Orders">
              <RefreshCw size={16} />
            </button>
          </div>

          {/* Batch Actions Bar (when orders selected) */}
          {selectedOrderIds.length > 0 && (
            <div
              style={{
                background: 'rgba(245, 158, 11, 0.15)',
                border: '1px solid var(--accent-gold)',
                padding: '10px 16px',
                borderRadius: 'var(--radius-md)',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                {selectedOrderIds.length} order(s) selected
              </span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button className="btn-primary" onClick={handleBatchMarkCompleted} style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
                  <Check size={16} /> Mark Selected as Delivered / Completed
                </button>
              </div>
            </div>
          )}

          {/* Orders Table */}
          {loadingOrders ? (
            <LoadingSpinner text="Loading orders..." />
          ) : orders.length === 0 ? (
            <div className="glass-card" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              No orders matching current filter criteria.
            </div>
          ) : (
            <div className="custom-table-wrapper">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px', textAlign: 'center' }}>
                      <button
                        onClick={handleSelectAllOrders}
                        style={{ background: 'transparent', color: 'inherit', display: 'flex', alignItems: 'center' }}
                        title="Select All"
                      >
                        {selectedOrderIds.length === orders.length && orders.length > 0 ? (
                          <CheckSquare size={18} color="var(--accent-gold)" />
                        ) : (
                          <Square size={18} />
                        )}
                      </button>
                    </th>
                    <th>Order No</th>
                    <th>Type</th>
                    <th>Customer Details</th>
                    <th>Items</th>
                    <th>Grand Total</th>
                    <th>Payment</th>
                    <th>Delivery Status & Quick Tick</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const isSelected = selectedOrderIds.includes(order._id);
                    const isDelivered = order.deliveryStatus === 'Delivered' || order.deliveryStatus === 'Completed';

                    return (
                      <tr key={order._id || order.orderNumber}>
                        <td style={{ textAlign: 'center' }}>
                          <button
                            onClick={() => handleSelectOrder(order._id)}
                            style={{ background: 'transparent', color: 'inherit' }}
                          >
                            {isSelected ? <CheckSquare size={18} color="var(--accent-gold)" /> : <Square size={18} />}
                          </button>
                        </td>

                        <td>
                          <strong style={{ color: 'var(--accent-gold)' }}>{order.orderNumber}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN') : 'Recent'}
                          </div>
                        </td>

                        <td>
                          {order.orderType === 'offline_spot' ? (
                            <span style={{ fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4', fontWeight: 700 }}>
                              🏬 Offline Spot
                            </span>
                          ) : (
                            <span style={{ fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-gold)', fontWeight: 700 }}>
                              🌐 Online Order
                            </span>
                          )}
                        </td>

                        <td>
                          <div style={{ fontWeight: 600 }}>{order.customer?.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.customer?.mobile}</div>
                          {order.orderType === 'online' && (
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              {order.customer?.address}, {order.customer?.pincode}
                            </div>
                          )}
                        </td>

                        <td>
                          <span style={{ fontWeight: 600 }}>{order.items?.length || 0} items</span>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {order.items?.reduce((s, i) => s + i.quantity, 0)} total pcs
                          </div>
                        </td>

                        <td>
                          <strong style={{ color: 'var(--accent-gold)', fontSize: '1rem' }}>₹{order.grandTotal}</strong>
                          {order.discount > 0 && (
                            <div style={{ fontSize: '0.75rem', color: '#16a34a' }}>-₹{order.discount} Disc</div>
                          )}
                        </td>

                        <td>
                          <div style={{ fontSize: '0.85rem' }}>{order.paymentMethod}</div>
                          <span style={{ fontSize: '0.75rem', color: order.paymentStatus === 'Paid' ? '#10b981' : '#f59e0b' }}>
                            {order.paymentStatus}
                          </span>
                        </td>

                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {/* Quick Tick / Mark Action Button */}
                            <button
                              onClick={() => handleToggleQuickMark(order)}
                              style={{
                                background: isDelivered ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.15)',
                                color: isDelivered ? '#10b981' : 'var(--accent-gold)',
                                border: `1px solid ${isDelivered ? '#10b981' : 'var(--accent-gold)'}`,
                                padding: '4px 8px',
                                borderRadius: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                              }}
                              title={isDelivered ? 'Click to revert status' : 'Click to quickly mark Confirmed/Delivered'}
                            >
                              <Check size={14} />
                              {isDelivered ? 'Done' : 'Mark'}
                            </button>

                            {order.orderType === 'offline_spot' ? (
                              <span className="status-badge status-completed">Completed</span>
                            ) : (
                              <select
                                value={order.deliveryStatus}
                                onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                                className="form-select"
                                style={{ padding: '4px 8px', fontSize: '0.8rem', width: 'auto' }}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Confirmed">Confirmed</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Out for Delivery">Out for Delivery</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            )}
                          </div>
                        </td>

                        <td>
                          <button
                            className="btn-outline-gold"
                            onClick={() => generateInvoicePDF(order)}
                            style={{ padding: '5px 10px', fontSize: '0.75rem' }}
                            title="Download Invoice PDF"
                          >
                            <Download size={14} /> PDF
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ----------------- TAB 2: PRODUCTS MANAGEMENT ----------------- */}
      {activeTab === 'products' && (
        <div className="fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Cracker Inventory & Catalog</h3>
            <button className="btn-primary" onClick={() => openProductModal()}>
              <Plus size={18} /> Add New Cracker Product
            </button>
          </div>

          <div className="custom-table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Sound / Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod) => (
                  <tr key={prod._id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img
                          src={prod.images && prod.images[0] ? prod.images[0] : '/logo.png'}
                          alt={prod.name}
                          style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover', background: 'var(--bg-tertiary)' }}
                        />
                        <div>
                          <strong style={{ fontSize: '0.9rem' }}>{prod.name}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {prod.pieces || '1 Box'} • {prod.images?.length || 1} Images
                          </div>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="product-category-tag" style={{ fontSize: '0.75rem' }}>{prod.category}</span>
                    </td>

                    <td>
                      <strong style={{ color: 'var(--accent-gold)' }}>₹{prod.price}</strong>
                      {prod.originalPrice > prod.price && (
                        <div style={{ fontSize: '0.75rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                          ₹{prod.originalPrice}
                        </div>
                      )}
                    </td>

                    <td>
                      <span style={{ fontWeight: 600, color: prod.stock > 10 ? '#10b981' : '#ef4444' }}>
                        {prod.stock} units
                      </span>
                    </td>

                    <td>
                      <div style={{ fontSize: '0.8rem' }}>{prod.soundLevel || 'Medium'}</div>
                      <div style={{ fontSize: '0.75rem', color: '#f59e0b' }}>★ {prod.rating || 5.0}</div>
                    </td>

                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => openProductModal(prod)}
                          style={{ background: 'var(--bg-tertiary)', color: 'var(--accent-gold)', padding: '6px', borderRadius: '6px' }}
                          title="Edit Product"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod._id)}
                          style={{ background: 'var(--bg-tertiary)', color: '#ef4444', padding: '6px', borderRadius: '6px' }}
                          title="Delete Product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ----------------- TAB 3: SPOT BILLING POS (ADMIN ONLY) ----------------- */}
      {activeTab === 'spot' && (
        <div className="fade-in">
          <SpotBilling products={products} onOrderCompleted={fetchOrders} />
        </div>
      )}

      {/* ----------------- TAB 4: SALES & REVENUE ANALYTICS (WITH START/END DATE & AMOUNT RANGE) ----------------- */}
      {activeTab === 'analytics' && (
        <div className="fade-in">
          {/* Controls Bar: Preset Period Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <h3 style={{ fontSize: '1.3rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={22} color="var(--accent-gold)" /> Revenue & Sales Analytics
            </h3>

            <div style={{ display: 'flex', gap: '8px', background: 'var(--bg-tertiary)', padding: '4px', borderRadius: 'var(--radius-md)' }}>
              {['today', 'month', 'year', 'all'].map((p) => (
                <button
                  key={p}
                  className={`nav-item-btn ${analyticsPeriod === p ? 'active' : ''}`}
                  onClick={() => {
                    setAnalyticsPeriod(p);
                    setStartDate('');
                    setEndDate('');
                  }}
                  style={{ textTransform: 'capitalize' }}
                >
                  {p === 'today' ? 'Today' : p === 'month' ? 'This Month' : p === 'year' ? 'This Year' : 'All-Time'}
                </button>
              ))}
            </div>
          </div>

          {/* Advanced Date Range & Amount Range Filter Box */}
          <div
            className="glass-card"
            style={{
              padding: '18px 20px',
              marginBottom: '28px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '16px',
              alignItems: 'end',
            }}
          >
            {/* Start Date Picker */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={14} color="var(--accent-gold)" /> Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setAnalyticsPeriod('custom');
                }}
                className="form-input"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              />
            </div>

            {/* End Date Picker */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Calendar size={14} color="var(--accent-gold)" /> End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setAnalyticsPeriod('custom');
                }}
                className="form-input"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              />
            </div>

            {/* Min Amount */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <DollarSign size={14} color="var(--accent-gold)" /> Min Amount (₹)
              </label>
              <input
                type="number"
                min="0"
                placeholder="e.g. 500"
                value={minAmount}
                onChange={(e) => setMinAmount(e.target.value)}
                className="form-input"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              />
            </div>

            {/* Max Amount */}
            <div>
              <label className="form-label" style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <DollarSign size={14} color="var(--accent-gold)" /> Max Amount (₹)
              </label>
              <input
                type="number"
                min="0"
                placeholder="e.g. 50000"
                value={maxAmount}
                onChange={(e) => setMaxAmount(e.target.value)}
                className="form-input"
                style={{ padding: '8px 10px', fontSize: '0.85rem' }}
              />
            </div>

            {/* Reset Filters */}
            <div>
              <button
                className="btn-secondary"
                onClick={() => {
                  setStartDate('');
                  setEndDate('');
                  setMinAmount('');
                  setMaxAmount('');
                  setAnalyticsPeriod('all');
                }}
                style={{ width: '100%', padding: '9px', fontSize: '0.85rem' }}
              >
                Reset Range
              </button>
            </div>
          </div>

          {loadingAnalytics || !analyticsData ? (
            <LoadingSpinner text="Analyzing sales & revenue metrics..." />
          ) : (
            <div>
              {/* Analytics Metric Cards */}
              <div className="counter-grid" style={{ margin: '0 0 30px' }}>
                <div className="counter-card">
                  <div className="counter-icon"><DollarSign size={24} /></div>
                  <div className="counter-number">₹{(analyticsData.totalRevenue || 0).toLocaleString('en-IN')}</div>
                  <div className="counter-label">Total Revenue ({startDate || endDate ? 'Filtered Range' : analyticsPeriod})</div>
                </div>

                <div className="counter-card">
                  <div className="counter-icon" style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4' }}><ShoppingBag size={24} /></div>
                  <div className="counter-number">{analyticsData.totalOrders || 0}</div>
                  <div className="counter-label">Orders in Selection</div>
                </div>

                <div className="counter-card">
                  <div className="counter-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}><TrendingUp size={24} /></div>
                  <div className="counter-number">₹{analyticsData.averageOrderValue || 0}</div>
                  <div className="counter-label">Average Order Value (AOV)</div>
                </div>

                <div className="counter-card">
                  <div className="counter-icon" style={{ background: 'rgba(225, 29, 72, 0.15)', color: '#e11d48' }}><Calculator size={24} /></div>
                  <div className="counter-number" style={{ fontSize: '1.6rem' }}>
                    ₹{analyticsData.onlineRevenue || 0} / ₹{analyticsData.offlineRevenue || 0}
                  </div>
                  <div className="counter-label">Online vs Spot POS Split</div>
                </div>
              </div>

              {/* Top Selling Crackers Leaderboard */}
              <div className="glass-card">
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '16px' }}>
                  🔥 Top-Selling Firecrackers Leaderboard
                </h3>

                {analyticsData.topSellingProducts && analyticsData.topSellingProducts.length > 0 ? (
                  <div className="custom-table-wrapper">
                    <table className="custom-table">
                      <thead>
                        <tr>
                          <th>Rank</th>
                          <th>Cracker Name</th>
                          <th>Category</th>
                          <th>Total Units Sold</th>
                          <th>Revenue Generated</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analyticsData.topSellingProducts.map((p, idx) => (
                          <tr key={idx}>
                            <td>
                              <span style={{ fontWeight: 800, color: idx === 0 ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
                                #{idx + 1}
                              </span>
                            </td>
                            <td><strong>{p.name}</strong></td>
                            <td><span className="product-category-tag">{p.category}</span></td>
                            <td><strong style={{ color: '#10b981' }}>{p.unitsSold} units</strong></td>
                            <td><strong style={{ color: 'var(--accent-gold)' }}>₹{p.revenue}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)' }}>
                    No sales recorded for the selected date & amount range.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ----------------- PRODUCT CREATE / EDIT MODAL ----------------- */}
      {isProductModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsProductModalOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '720px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>
                  {editingProduct ? '✏️ Edit Cracker Product' : '✨ Add New Cracker Product'}
                </h3>
                <p style={{ margin: '3px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {editingProduct ? 'Update product details, pricing, inventory & photos' : 'Fill in firecracker catalog details and upload pictures'}
                </p>
              </div>
              <button className="modal-close-btn" onClick={() => setIsProductModalOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
              <div className="modal-body" style={{ maxHeight: 'calc(85vh - 140px)', overflowY: 'auto' }}>
                {/* 1. Basic Details */}
                <div className="form-group">
                  <label className="form-label">Cracker Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 30 Shots Hollywood Sky Spectacular"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                  {/* Category with Flexible Combobox / Datalist */}
                  <div className="form-group">
                    <label className="form-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Category *</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Select or type new</span>
                    </label>
                    <input
                      type="text"
                      list="cracker-categories-list"
                      required
                      placeholder="e.g. Sparklers, Ground Chakkars"
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="form-input"
                    />
                    <datalist id="cracker-categories-list">
                      {categories.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Sound Level</label>
                    <select
                      value={productForm.soundLevel}
                      onChange={(e) => setProductForm({ ...productForm, soundLevel: e.target.value })}
                      className="form-select"
                    >
                      <option value="Low">Low (Kids Safe / Smoke-Free)</option>
                      <option value="Medium">Medium (Festive Standard)</option>
                      <option value="High">High Acoustic (Loud Bang)</option>
                      <option value="Aerial Spectacle">Aerial Spectacle (Sky Fireworks)</option>
                    </select>
                  </div>
                </div>

                {/* 2. Pricing & Inventory */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">Selling Price (₹) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="e.g. 450"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Original MRP (₹)</label>
                    <input
                      type="number"
                      min="1"
                      placeholder="e.g. 650"
                      value={productForm.originalPrice}
                      onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Stock Quantity</label>
                    <input
                      type="number"
                      min="0"
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Pieces / Pack</label>
                    <input
                      type="text"
                      placeholder="1 Box / 10 Pcs"
                      value={productForm.pieces}
                      onChange={(e) => setProductForm({ ...productForm, pieces: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                {/* 3. Product Images (Supports PNG, JPG, JPEG, WEBP File Upload + Live Preview + URL) */}
                <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '16px', marginBottom: '16px', background: 'var(--bg-tertiary)' }}>
                  <label className="form-label" style={{ fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Image size={18} /> Product Images (PNG, JPG, WEBP File Upload or Web URL)
                  </label>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '12px' }}>
                    {['image1', 'image2', 'image3'].map((slotKey, idx) => (
                      <div key={slotKey} style={{ background: 'var(--bg-secondary)', border: '1px dashed var(--border-color)', borderRadius: '10px', padding: '10px', textAlign: 'center', position: 'relative' }}>
                        <span style={{ fontSize: '0.76rem', fontWeight: 700, color: idx === 0 ? 'var(--accent-gold)' : 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                          {idx === 0 ? '⭐ Main Cover Photo *' : `Extra Angle Photo ${idx + 1}`}
                        </span>

                        {productForm[slotKey] ? (
                          <div style={{ position: 'relative', width: '100%', height: '110px', borderRadius: '8px', overflow: 'hidden', marginBottom: '8px', border: '1px solid var(--border-color)', background: '#000' }}>
                            <img
                              src={productForm[slotKey]}
                              alt={`Preview ${idx + 1}`}
                              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                            />
                            <button
                              type="button"
                              onClick={() => setProductForm(prev => ({ ...prev, [slotKey]: '' }))}
                              style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(239,68,68,0.9)', color: '#fff', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                              title="Remove photo"
                            >
                              <X size={13} />
                            </button>
                          </div>
                        ) : (
                          <label style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '110px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', cursor: 'pointer', border: '1px dashed var(--border-color)', marginBottom: '8px', padding: '8px', transition: 'border-color 0.2s' }}>
                            <Upload size={22} style={{ color: 'var(--accent-gold)', marginBottom: '4px' }} />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)', fontWeight: 600 }}>Choose PNG / JPG</span>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>click to upload file</span>
                            <input
                              type="file"
                              accept="image/png, image/jpeg, image/jpg, image/webp"
                              onChange={(e) => handleImageFileUpload(e, slotKey)}
                              style={{ display: 'none' }}
                            />
                          </label>
                        )}

                        <input
                          type="text"
                          placeholder="or paste URL..."
                          value={productForm[slotKey]}
                          onChange={(e) => setProductForm({ ...productForm, [slotKey]: e.target.value })}
                          className="form-input"
                          style={{ fontSize: '0.72rem', padding: '6px 8px' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Description & Badges */}
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    rows={2}
                    placeholder="Enter product description, safety tips, packaging..."
                    value={productForm.description}
                    onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                    className="form-textarea"
                  />
                </div>

                <div style={{ display: 'flex', gap: '24px', marginTop: '10px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                    <input
                      type="checkbox"
                      checked={productForm.isBestSeller}
                      onChange={(e) => setProductForm({ ...productForm, isBestSeller: e.target.checked })}
                    />
                    <span>🔥 Mark as <strong>Best Seller</strong></span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>
                    <input
                      type="checkbox"
                      checked={productForm.isEcoFriendly}
                      onChange={(e) => setProductForm({ ...productForm, isEcoFriendly: e.target.checked })}
                    />
                    <span>🌱 <strong>Eco-Friendly</strong> Certified</span>
                  </label>
                </div>
              </div>

              {/* 5. Sticky Action Footer */}
              <div className="modal-footer">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="btn-secondary"
                  style={{ padding: '10px 18px' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ padding: '10px 24px', minWidth: '180px' }}
                >
                  {editingProduct ? 'Save Product Changes' : 'Create Cracker Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

