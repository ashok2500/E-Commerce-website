import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  originalPrice: {
    type: Number,
    default: function () {
      return Math.round(this.price * 1.35); // 35% festive MRP markup
    },
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  stock: {
    type: Number,
    default: 100,
    min: 0,
  },
  description: {
    type: String,
    default: 'Premium high-quality festive firecrackers from Sivakasi with vibrant sparkles, safe ignition, and dazzling light effects.',
  },
  images: {
    type: [String],
    default: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80',
    ],
  },
  pieces: {
    type: String,
    default: '1 Box / 10 Pcs',
  },
  rating: {
    type: Number,
    default: 5.0,
  },
  soundLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Aerial Spectacle'],
    default: 'Medium',
  },
  isBestSeller: {
    type: Boolean,
    default: false,
  },
  isEcoFriendly: {
    type: Boolean,
    default: true,
  }
}, {
  timestamps: true
});

const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
export default Product;
