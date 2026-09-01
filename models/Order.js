import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: false,
  },
  name: { type: String, required: true },
  category: { type: String, default: 'General' },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  total: { type: Number, required: true },
  image: { type: String },
});

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: true,
    unique: true,
  },
  orderType: {
    type: String,
    enum: ['online', 'offline_spot'],
    default: 'online',
  },
  customer: {
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, default: '' },
    address: { type: String, default: '' },
    pincode: { type: String, default: '' },
  },
  items: [orderItemSchema],
  subtotal: {
    type: Number,
    required: true,
  },
  deliveryCharge: {
    type: Number,
    default: 50, // 50 for online, 0 for spot
  },
  discount: {
    type: Number,
    default: 0,
  },
  grandTotal: {
    type: Number,
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Card', 'GPay', 'COD', 'Online UPI', 'Net Banking'],
    default: 'COD',
  },
  paymentStatus: {
    type: String,
    enum: ['Paid', 'Pending', 'Cash on Delivery'],
    default: 'Pending',
  },
  deliveryStatus: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered', 'Completed', 'Cancelled'],
    default: 'Pending',
  },
  billingStaff: {
    type: String,
    default: 'Online Portal',
  },
  notes: {
    type: String,
    default: '',
  }
}, {
  timestamps: true,
});

const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
export default Order;
