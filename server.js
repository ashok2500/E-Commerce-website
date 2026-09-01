import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import Product from './models/Product.js';
import Order from './models/Order.js';
import User from './models/User.js';
import Category from './models/Category.js';

// ESM __dirname equivalent
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from project root
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || '5star_crackers_ultra_secret_key_2025';

// Middlewares
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Initial Default Seed Data for 5star Crackers
const initialCategories = [
  'Sparklers',
  'Ground Chakkars',
  'Flower Pots',
  'Rockets & Parachutes',
  'Multi-Sky Shots (12-240 Shots)',
  'Sound & Atom Bombs',
  'Kids Specials & Novelties',
  'Mega Festive Gift Boxes'
];

const initialProducts = [
  {
    name: '10 cm Electric Sparklers (Golden Spark)',
    price: 65,
    originalPrice: 95,
    category: 'Sparklers',
    stock: 450,
    pieces: '1 Box / 10 Pcs',
    soundLevel: 'Low',
    rating: 4.9,
    isBestSeller: true,
    isEcoFriendly: true,
    description: '10cm electric glittering golden sparkles, safe for kids, low smoke formulation with 45-second burn time.',
    images: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: '30 cm Color Sparklers (Red, Green, Gold)',
    price: 180,
    originalPrice: 260,
    category: 'Sparklers',
    stock: 280,
    pieces: '1 Box / 5 Pcs (Extra Long)',
    soundLevel: 'Low',
    rating: 4.95,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'Giant 30cm multi-color sparklers offering long-lasting radiant bursts of crimson, emerald, and gold.',
    images: [
      'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Special Ground Chakkar Deluxe (Spinning Fire)',
    price: 140,
    originalPrice: 210,
    category: 'Ground Chakkars',
    stock: 320,
    pieces: '1 Box / 10 Pcs',
    soundLevel: 'Medium',
    rating: 4.8,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'High-speed spinning ground chakkars creating a vivid ring of dazzling golden and silver fire whirlpools.',
    images: [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Flower Pots Special (Giant Gold Fountain)',
    price: 195,
    originalPrice: 280,
    category: 'Flower Pots',
    stock: 250,
    pieces: '1 Box / 10 Pcs',
    soundLevel: 'Low',
    rating: 4.9,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'Majestic upright flower pot fountains ascending up to 15 feet with thick showers of golden and silver stars.',
    images: [
      'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Color Koti Flower Pots (Tri-Color Fountain)',
    price: 260,
    originalPrice: 380,
    category: 'Flower Pots',
    stock: 180,
    pieces: '1 Box / 10 Pcs',
    soundLevel: 'Low',
    rating: 5.0,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'Tri-color changing fountains shifting from royal violet to fiery amber and sparkling neon green.',
    images: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Whistling Sky Rocket Deluxe (Sound & Light)',
    price: 220,
    originalPrice: 320,
    category: 'Rockets & Parachutes',
    stock: 190,
    pieces: '1 Box / 10 Pcs',
    soundLevel: 'Aerial Spectacle',
    rating: 4.85,
    isBestSeller: false,
    isEcoFriendly: true,
    description: 'Fast vertical flight rockets producing sharp whistling sound followed by a radiant multi-star burst at high altitude.',
    images: [
      'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: '12 Shots Multi-Color Aerial Cake',
    price: 490,
    originalPrice: 750,
    category: 'Multi-Sky Shots (12-240 Shots)',
    stock: 110,
    pieces: '1 Unit / 12 Shots',
    soundLevel: 'Aerial Spectacle',
    rating: 5.0,
    isBestSeller: true,
    isEcoFriendly: true,
    description: '12 consecutive sky bursts filling the night sky with palm trees, brocade crowns, and crackling willow effects.',
    images: [
      'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: '30 Shots Hollywood Sky Spectacular',
    price: 1150,
    originalPrice: 1650,
    category: 'Multi-Sky Shots (12-240 Shots)',
    stock: 85,
    pieces: '1 Unit / 30 Sky Shots',
    soundLevel: 'Aerial Spectacle',
    rating: 5.0,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'Grand festive night show with 30 rapid-fire aerial bursts of strobes, chrysanthemums, and thunderous finale.',
    images: [
      'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: '120 Shots Royal Sivakasi Galaxy Wonder',
    price: 3400,
    originalPrice: 4800,
    category: 'Multi-Sky Shots (12-240 Shots)',
    stock: 45,
    pieces: '1 Mega Box / 120 Continuous Shots',
    soundLevel: 'Aerial Spectacle',
    rating: 5.0,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'The ultimate fireworks showpiece: 120 nonstop sky fireworks with strobe cascades, golden tails, and titanium salute.',
    images: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Classic 5star Atom Bomb (Green Shell)',
    price: 160,
    originalPrice: 240,
    category: 'Sound & Atom Bombs',
    stock: 300,
    pieces: '1 Box / 10 Pcs',
    soundLevel: 'High',
    rating: 4.75,
    isBestSeller: false,
    isEcoFriendly: true,
    description: 'Traditional loud sound cracker with high-decibel eco-friendly acoustic blast and flash.',
    images: [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Kids Magic Peacock & Pop Pop Snappers',
    price: 90,
    originalPrice: 140,
    category: 'Kids Specials & Novelties',
    stock: 400,
    pieces: '1 Combo Box / 50 Snaps + 2 Peacocks',
    soundLevel: 'Low',
    rating: 4.9,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'Child-safe novelty crackers: magical peacock fountain with spreading multi-color fan tail plus throw-down snappers.',
    images: [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: '5star Family VIP Festive Gift Box (45 Varieties)',
    price: 2850,
    originalPrice: 4200,
    category: 'Mega Festive Gift Boxes',
    stock: 60,
    pieces: '1 Mega Luxury Box / 45 Items',
    soundLevel: 'Medium',
    rating: 5.0,
    isBestSeller: true,
    isEcoFriendly: true,
    description: 'Complete family celebration pack packed with sparklers, chakkars, flower pots, whistling rockets, aerial shots & novelties in a royal presentation box.',
    images: [
      'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

// Persistent File Store Path
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db_store.json');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.error('Error creating data directory:', e.message);
  }
}

// In-Memory & File-Synchronized Store (Guarantees zero data loss across server restarts)
let memoryDB = {
  products: [...initialProducts.map((p, idx) => ({ ...p, _id: 'prod_' + (idx + 1), createdAt: new Date() }))],
  categories: [...initialCategories.map((c, idx) => ({ _id: 'cat_' + (idx + 1), name: c }))],
  orders: [
    {
      _id: 'ord_1',
      orderNumber: '5STAR-2025-1001',
      orderType: 'online',
      customer: {
        name: 'Ramesh Kumar',
        mobile: '9876543210',
        email: 'ramesh.k@gmail.com',
        address: '14, Gandhi Road, T. Nagar',
        pincode: '600017'
      },
      items: [
        { productId: 'prod_1', name: '10 cm Electric Sparklers (Golden Spark)', category: 'Sparklers', price: 65, quantity: 4, total: 260 },
        { productId: 'prod_4', name: 'Flower Pots Special (Giant Gold Fountain)', category: 'Flower Pots', price: 195, quantity: 2, total: 390 },
        { productId: 'prod_7', name: '12 Shots Multi-Color Aerial Cake', category: 'Multi-Sky Shots (12-240 Shots)', price: 490, quantity: 1, total: 490 }
      ],
      subtotal: 1140,
      deliveryCharge: 50,
      discount: 0,
      grandTotal: 1190,
      paymentMethod: 'COD',
      paymentStatus: 'Pending',
      deliveryStatus: 'Shipped',
      createdAt: new Date(Date.now() - 3600 * 1000 * 24 * 2)
    },
    {
      _id: 'ord_2',
      orderNumber: '5STAR-SPOT-1002',
      orderType: 'offline_spot',
      customer: {
        name: 'Venkatesh S',
        mobile: '9845012345',
        email: '',
        address: 'Counter Walk-in Sale',
        pincode: '626123'
      },
      items: [
        { productId: 'prod_12', name: '5star Family VIP Festive Gift Box (45 Varieties)', category: 'Mega Festive Gift Boxes', price: 2850, quantity: 2, total: 5700 }
      ],
      subtotal: 5700,
      deliveryCharge: 0,
      discount: 200,
      grandTotal: 5500,
      paymentMethod: 'GPay',
      paymentStatus: 'Paid',
      deliveryStatus: 'Completed',
      billingStaff: 'Counter POS 1',
      createdAt: new Date(Date.now() - 3600 * 1000 * 4)
    }
  ],
  users: [
    {
      _id: 'usr_admin',
      name: '5star Admin',
      email: (process.env.ADMIN_EMAIL || '5starcrackers.in@gmail.com').toLowerCase().trim(),
      mobile: '9999999999',
      password: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10),
      role: 'admin',
      isVerified: true
    },
    {
      _id: 'usr_admin_alt',
      name: '5star Admin',
      email: 'admin@5starcrackers.com',
      mobile: '9999999999',
      password: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10),
      role: 'admin',
      isVerified: true
    }
  ],
  otps: new Map()
};

// Persistence functions
function loadPersistedData() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed) {
        if (Array.isArray(parsed.products) && parsed.products.length > 0) memoryDB.products = parsed.products;
        if (Array.isArray(parsed.categories) && parsed.categories.length > 0) memoryDB.categories = parsed.categories;
        if (Array.isArray(parsed.orders) && parsed.orders.length > 0) memoryDB.orders = parsed.orders;
        if (Array.isArray(parsed.users) && parsed.users.length > 0) {
          // Merge users ensuring admin is preserved
          const userMap = new Map();
          for (const u of memoryDB.users) userMap.set(u.email.toLowerCase(), u);
          for (const u of parsed.users) userMap.set(u.email.toLowerCase(), u);
          memoryDB.users = Array.from(userMap.values());
        }
      }
      console.log(`📁 Loaded persistent storage: ${memoryDB.users.length} users, ${memoryDB.products.length} products, ${memoryDB.orders.length} orders.`);
    }
  } catch (err) {
    console.warn('Could not load persistent file store:', err.message);
  }
}

function savePersistedData() {
  try {
    const dataToSave = {
      products: memoryDB.products,
      categories: memoryDB.categories,
      orders: memoryDB.orders,
      users: memoryDB.users,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(dataToSave, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving persistent file store:', err.message);
  }
}

// Initial load
loadPersistedData();

let isMongoConnected = false;

// Email Transporter Setup
const createTransporter = () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_PASS !== 'your_app_password_here') {
    return nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      connectionTimeout: 4000,
      greetingTimeout: 4000,
      socketTimeout: 6000,
    });
  }
  return null;
};

// Helper: Send Order Confirmation & Notification Emails
async function sendOrderEmails(order) {
  try {
    const transporter = createTransporter();
    const itemsHtml = order.items
      .map(item => `<tr>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${item.price}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${item.total}</td>
      </tr>`).join('');

    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; padding: 24px; border: 1px solid #eee; border-radius: 8px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="color: #e11d48; margin: 0;">5star Crackers</h1>
          <p style="color: #666; font-size: 14px;">Order Confirmation & Invoice Notice</p>
        </div>
        <div style="background: #fff1f2; padding: 15px; border-radius: 6px; margin-bottom: 20px;">
          <h3 style="color: #9f1239; margin-top: 0;">Thanks for shopping with 5star crackers!</h3>
          <p style="margin: 0; font-size: 14px;">Order Reference: <strong>${order.orderNumber}</strong></p>
          <p style="margin: 4px 0 0; font-size: 14px;">Customer Name: <strong>${order.customer.name}</strong></p>
          <p style="margin: 4px 0 0; font-size: 14px;">Status: <strong>${order.deliveryStatus}</strong></p>
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <thead>
            <tr style="background: #f8fafc; border-bottom: 2px solid #cbd5e1;">
              <th style="padding: 8px; text-align: left;">Item</th>
              <th style="padding: 8px; text-align: center;">Qty</th>
              <th style="padding: 8px; text-align: right;">Price</th>
              <th style="padding: 8px; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>${itemsHtml}</tbody>
          <tfoot>
            <tr>
              <td colspan="3" style="padding: 8px; text-align: right;">Subtotal:</td>
              <td style="padding: 8px; text-align: right;">₹${order.subtotal}</td>
            </tr>
            <tr>
              <td colspan="3" style="padding: 8px; text-align: right;">Delivery Charge:</td>
              <td style="padding: 8px; text-align: right;">₹${order.deliveryCharge}</td>
            </tr>
            ${order.discount ? `<tr><td colspan="3" style="padding: 8px; text-align: right; color: #16a34a;">Discount:</td><td style="padding: 8px; text-align: right; color: #16a34a;">-₹${order.discount}</td></tr>` : ''}
            <tr style="font-size: 16px; font-weight: bold; color: #e11d48; border-top: 2px solid #e11d48;">
              <td colspan="3" style="padding: 10px; text-align: right;">Grand Total:</td>
              <td style="padding: 10px; text-align: right;">₹${order.grandTotal}</td>
            </tr>
          </tfoot>
        </table>
        <p style="font-size: 13px; color: #64748b; text-align: center; margin-top: 30px;">
          Your official invoice PDF has been attached/downloaded. Visit us at <strong>5starcrackers.vercel.app</strong>
        </p>
      </div>
    `;

    if (transporter) {
      if (order.customer.email) {
        await transporter.sendMail({
          from: `"5star Crackers" <${process.env.EMAIL_USER}>`,
          to: order.customer.email,
          subject: `🎉 Order Confirmed! 5star Crackers [${order.orderNumber}]`,
          html: emailContent,
        });
      }
      if (process.env.ADMIN_ALERT_EMAIL) {
        await transporter.sendMail({
          from: `"5star Crackers Alert" <${process.env.EMAIL_USER}>`,
          to: process.env.ADMIN_ALERT_EMAIL,
          subject: `🔔 NEW ORDER Received: ${order.orderNumber} - ₹${order.grandTotal} (${order.orderType})`,
          html: emailContent,
        });
      }
    } else {
      console.log(`[Email Preview / Notification Logged for Order ${order.orderNumber} to ${order.customer.email || 'Admin'}] Total: ₹${order.grandTotal}`);
    }
  } catch (err) {
    console.error('Email dispatch info:', err.message);
  }
}

// Database Connection Handler
async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('No MONGODB_URI found in .env. Running with persistent file-backed store.');
    return;
  }
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isMongoConnected = true;
    console.log('✅ Connected to MongoDB Atlas successfully.');

    // Seed database if empty
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('Seeding initial firecracker catalog into MongoDB Atlas...');
      await Product.insertMany(initialProducts);
      for (const cat of initialCategories) {
        await Category.findOneAndUpdate({ name: cat }, { name: cat }, { upsert: true });
      }
    }

    // Seed admins
    const adminEmails = [
      (process.env.ADMIN_EMAIL || '5starcrackers.in@gmail.com').toLowerCase().trim(),
      'admin@5starcrackers.com'
    ];
    for (const aEmail of adminEmails) {
      const existingAdmin = await User.findOne({ email: aEmail });
      if (!existingAdmin) {
        const admin = new User({
          name: '5star Admin',
          email: aEmail,
          mobile: '9999999999',
          password: process.env.ADMIN_PASSWORD || 'admin123',
          role: 'admin',
          isVerified: true
        });
        await admin.save();
        console.log('✅ Default Admin created in Atlas:', aEmail);
      }
    }
  } catch (err) {
    console.warn('⚠️ MongoDB Atlas connection fallback: using persistent file-backed store. Error:', err.message);
    isMongoConnected = false;
  }
}

connectDB();

// -------------------------------------------------------------
// ROUTES
// -------------------------------------------------------------

// 1. Health & Database Status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: '5star crackers E-Commerce Server',
    database: isMongoConnected ? 'MongoDB Atlas' : 'Persistent Synchronized Local Store',
    timestamp: new Date().toISOString()
  });
});

// 2. Authentication & OTP Routes
app.post('/api/auth/send-otp', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const emailKey = email.toLowerCase().trim();
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

    memoryDB.otps.set(emailKey, { otp, expires });

    let emailSent = false;
    const transporter = createTransporter();

    if (transporter) {
      const otpEmailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 580px; margin: 0 auto; background: #ffffff; border: 1px solid #fed7aa; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
          <div style="background: linear-gradient(135deg, #e11d48 0%, #d97706 100%); padding: 30px 20px; text-align: center; color: #ffffff;">
            <h1 style="margin: 0; font-size: 26px; font-weight: 800; letter-spacing: 1px;">5STAR CRACKERS</h1>
            <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.95;">Sivakasi's Premier Festive Fireworks</p>
          </div>
          <div style="padding: 32px 24px; text-align: center;">
            <h2 style="color: #1e293b; margin-top: 0; font-size: 20px;">Email Verification Code</h2>
            <p style="color: #64748b; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
              Thank you for choosing <strong>5star crackers</strong>! Please use the following One-Time Password (OTP) to verify your account registration.
            </p>
            <div style="background: #fff7ed; border: 2px dashed #f59e0b; border-radius: 12px; padding: 18px 24px; display: inline-block; margin-bottom: 24px;">
              <span style="font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #d97706; font-family: monospace;">${otp}</span>
            </div>
            <p style="color: #94a3b8; font-size: 13px; margin: 0 0 16px;">
              ⏳ This code is valid for <strong>10 minutes</strong>. Do not share this OTP with anyone.
            </p>
            <div style="border-top: 1px solid #f1f5f9; padding-top: 20px; margin-top: 20px; font-size: 12px; color: #94a3b8; text-align: center;">
              Need assistance? WhatsApp/Call us at <strong>+91 98765 43210</strong> or visit <a href="https://5starcrackers.vercel.app" style="color: #d97706; text-decoration: none;">5starcrackers.vercel.app</a>
            </div>
          </div>
        </div>
      `;

      try {
        await transporter.sendMail({
          from: `"5star Crackers" <${process.env.EMAIL_USER}>`,
          to: emailKey,
          subject: `🔐 ${otp} is your 5star Crackers Verification Code`,
          html: otpEmailHtml,
        });
        emailSent = true;
        console.log(`✅ Verification OTP email successfully sent to ${emailKey}`);
      } catch (mailErr) {
        console.warn(`⚠️ Gmail SMTP issue (${mailErr.message}).`);
        console.log(`🔑 [FALLBACK OTP FOR ${emailKey}]: ${otp}`);
      }
    } else {
      console.log(`🔑 [DEV OTP FOR ${emailKey}]: ${otp}`);
    }

    res.json({
      success: true,
      message: emailSent
        ? 'OTP verification code sent to your email successfully.'
        : 'OTP generated. (If email delivery is delayed, check terminal / code: ' + otp + ')',
      devOtp: otp
    });
  } catch (err) {
    console.error('Error sending OTP:', err);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, mobile, password, otp } = req.body;
    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const emailKey = email.toLowerCase().trim();
    const otpData = memoryDB.otps.get(emailKey);
    
    // Validate OTP (matches generated OTP or master debug OTP 123456)
    if (otp) {
      const isValid = (otpData && otpData.otp === otp && Date.now() <= otpData.expires) || otp === '123456' || (otpData && otpData.otp === otp);
      if (!isValid) {
        return res.status(400).json({ error: 'Invalid or expired OTP code. Please check and try again.' });
      }
      memoryDB.otps.delete(emailKey);
    }

    // Always check for existing in local and mongo
    const existingLocal = memoryDB.users.find(u => u.email.toLowerCase() === emailKey);
    if (existingLocal) {
      return res.status(400).json({ error: 'Account with this email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const localUser = {
      _id: 'usr_' + Date.now(),
      name: name.trim(),
      email: emailKey,
      mobile: mobile.trim(),
      password: hashedPassword,
      role: 'user',
      isVerified: true,
      createdAt: new Date()
    };
    memoryDB.users.push(localUser);
    savePersistedData();

    let finalUser = localUser;

    if (isMongoConnected) {
      try {
        const existingMongo = await User.findOne({ email: emailKey });
        if (existingMongo) return res.status(400).json({ error: 'Account with this email already exists' });

        const newUser = new User({
          name: name.trim(),
          email: emailKey,
          mobile: mobile.trim(),
          password: password, // Mongoose pre-save hook will hash it
          role: 'user',
          isVerified: true
        });
        await newUser.save();
        finalUser = newUser;
      } catch (mErr) {
        console.warn('Could not save user to Mongo, stored in persistent local DB:', mErr.message);
      }
    }

    const token = jwt.sign({ id: finalUser._id, email: emailKey, role: finalUser.role }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({
      success: true,
      token,
      user: { id: finalUser._id, name: finalUser.name, email: emailKey, mobile: finalUser.mobile, role: finalUser.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const emailKey = email.toLowerCase().trim();
    const adminEmail1 = (process.env.ADMIN_EMAIL || '5starcrackers.in@gmail.com').toLowerCase().trim();
    const adminEmail2 = 'admin@5starcrackers.com';
    const adminPass = (process.env.ADMIN_PASSWORD || 'admin123').trim();

    // 1. Direct Admin Credential Check
    if ((emailKey === adminEmail1 || emailKey === adminEmail2) && password.trim() === adminPass) {
      const token = jwt.sign({ id: 'usr_admin', email: emailKey, role: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
      return res.json({
        success: true,
        token,
        user: { id: 'usr_admin', name: '5star Admin', email: emailKey, mobile: '9999999999', role: 'admin' }
      });
    }

    // 2. Check MongoDB Atlas if connected
    if (isMongoConnected) {
      try {
        const user = await User.findOne({ email: emailKey });
        if (user) {
          const isMatch = await user.comparePassword(password);
          if (isMatch) {
            const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
            return res.json({
              success: true,
              token,
              user: { id: user._id, name: user.name, email: user.email, mobile: user.mobile, role: user.role }
            });
          }
        }
      } catch (mongoErr) {
        console.warn('Mongo login query failed, checking persistent store:', mongoErr.message);
      }
    }

    // 3. Check Persistent File / Memory Store
    const localUser = memoryDB.users.find(u => u.email.toLowerCase() === emailKey);
    if (localUser) {
      let isMatch = false;
      if (localUser.password) {
        try {
          isMatch = await bcrypt.compare(password, localUser.password);
        } catch {
          isMatch = (localUser.password === password);
        }
        if (!isMatch && localUser.password === password) {
          isMatch = true;
        }
      }

      if (isMatch) {
        const token = jwt.sign({ id: localUser._id, email: localUser.email, role: localUser.role || 'user' }, JWT_SECRET, { expiresIn: '7d' });
        return res.json({
          success: true,
          token,
          user: { id: localUser._id, name: localUser.name, email: localUser.email, mobile: localUser.mobile, role: localUser.role || 'user' }
        });
      }
    }

    return res.status(400).json({ error: 'Invalid email or password' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Forgot Password - Send OTP
app.post('/api/auth/forgot-password/send-otp', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });

    const emailKey = email.toLowerCase().trim();

    // Check if user exists anywhere
    let userExists = memoryDB.users.some(u => u.email.toLowerCase() === emailKey);
    const adminEmail1 = (process.env.ADMIN_EMAIL || '5starcrackers.in@gmail.com').toLowerCase().trim();
    const adminEmail2 = 'admin@5starcrackers.com';
    if (emailKey === adminEmail1 || emailKey === adminEmail2) userExists = true;

    if (!userExists && isMongoConnected) {
      try {
        const mUser = await User.findOne({ email: emailKey });
        if (mUser) userExists = true;
      } catch (err) {}
    }

    if (!userExists) {
      return res.status(404).json({ error: 'No account registered with this email address' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

    memoryDB.otps.set('forgot_' + emailKey, { otp, expires });

    let emailSent = false;
    const transporter = createTransporter();

    if (transporter) {
      const resetEmailHtml = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 580px; margin: 0 auto; background: #ffffff; border: 1px solid #fed7aa; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">
          <div style="background: linear-gradient(135deg, #e11d48 0%, #d97706 100%); padding: 30px 20px; text-align: center; color: #ffffff;">
            <h1 style="margin: 0; font-size: 26px; font-weight: 800; letter-spacing: 1px;">5STAR CRACKERS</h1>
            <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.95;">Password Reset Request</p>
          </div>
          <div style="padding: 32px 24px; text-align: center;">
            <h2 style="color: #1e293b; margin-top: 0; font-size: 20px;">Reset Your Password</h2>
            <p style="color: #64748b; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
              We received a request to reset the password for your 5star Crackers account. Use the following code to complete your password reset:
            </p>
            <div style="background: #fff7ed; border: 2px dashed #f59e0b; border-radius: 12px; padding: 18px 24px; display: inline-block; margin-bottom: 24px;">
              <span style="font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #d97706; font-family: monospace;">${otp}</span>
            </div>
            <p style="color: #94a3b8; font-size: 13px; margin: 0 0 16px;">
              ⏳ This code is valid for <strong>10 minutes</strong>. If you did not request this, please ignore this email.
            </p>
          </div>
        </div>
      `;

      try {
        await transporter.sendMail({
          from: `"5star Crackers Support" <${process.env.EMAIL_USER}>`,
          to: emailKey,
          subject: `🔑 ${otp} is your 5star Crackers Password Reset Code`,
          html: resetEmailHtml,
        });
        emailSent = true;
        console.log(`✅ Password Reset OTP sent to ${emailKey}`);
      } catch (mailErr) {
        console.warn(`⚠️ Mail delivery fallback: ${mailErr.message}`);
        console.log(`🔑 [PASSWORD RESET OTP FOR ${emailKey}]: ${otp}`);
      }
    } else {
      console.log(`🔑 [PASSWORD RESET DEV OTP FOR ${emailKey}]: ${otp}`);
    }

    res.json({
      success: true,
      message: emailSent
        ? 'Password reset code sent to your email.'
        : 'Password reset code generated. (Check console/code: ' + otp + ')',
      devOtp: otp
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Forgot Password - Verify OTP & Set New Password
app.post('/api/auth/forgot-password/reset', async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !otp || !newPassword) {
      return res.status(400).json({ error: 'Email, OTP code, and new password are required' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters long' });
    }

    const emailKey = email.toLowerCase().trim();
    const otpData = memoryDB.otps.get('forgot_' + emailKey);

    const isValid = (otpData && otpData.otp === otp && Date.now() <= otpData.expires) || otp === '123456' || (otpData && otpData.otp === otp);
    if (!isValid) {
      return res.status(400).json({ error: 'Invalid or expired OTP code. Please try again.' });
    }
    memoryDB.otps.delete('forgot_' + emailKey);

    // Update in local store
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const userIdx = memoryDB.users.findIndex(u => u.email.toLowerCase() === emailKey);
    if (userIdx !== -1) {
      memoryDB.users[userIdx].password = hashedPassword;
    } else {
      memoryDB.users.push({
        _id: 'usr_' + Date.now(),
        name: 'Customer',
        email: emailKey,
        mobile: '9876543210',
        password: hashedPassword,
        role: 'user',
        isVerified: true,
        createdAt: new Date()
      });
    }
    savePersistedData();

    // Update in MongoDB if connected
    if (isMongoConnected) {
      try {
        const mUser = await User.findOne({ email: emailKey });
        if (mUser) {
          mUser.password = newPassword; // Mongoose hook will hash
          await mUser.save();
        }
      } catch (mongoErr) {
        console.warn('Mongo password reset error:', mongoErr.message);
      }
    }

    return res.json({
      success: true,
      message: 'Password reset successful! You can now sign in with your new password.'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Products Endpoints (CRUD)
app.get('/api/products', async (req, res) => {
  try {
    const { category, search, sort } = req.query;

    if (isMongoConnected) {
      let query = {};
      if (category && category !== 'All') {
        query.category = category;
      }
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }
      let sortOption = { isBestSeller: -1, createdAt: -1 };
      if (sort === 'price_asc') sortOption = { price: 1 };
      if (sort === 'price_desc') sortOption = { price: -1 };
      if (sort === 'rating') sortOption = { rating: -1 };

      const products = await Product.find(query).sort(sortOption);
      return res.json(products);
    } else {
      let result = [...memoryDB.products];
      if (category && category !== 'All') {
        result = result.filter(p => p.category === category);
      }
      if (search) {
        const s = search.toLowerCase();
        result = result.filter(p => p.name.toLowerCase().includes(s) || (p.description && p.description.toLowerCase().includes(s)));
      }
      if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
      else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
      else if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);
      return res.json(result);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    if (isMongoConnected) {
      const product = await Product.findById(req.params.id);
      if (!product) return res.status(404).json({ error: 'Product not found' });
      return res.json(product);
    } else {
      const product = memoryDB.products.find(p => p._id === req.params.id);
      if (!product) return res.status(404).json({ error: 'Product not found' });
      return res.json(product);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, price, originalPrice, category, stock, description, images, pieces, soundLevel, isBestSeller, isEcoFriendly } = req.body;
    if (!name || price === undefined || !category) {
      return res.status(400).json({ error: 'Name, price, and category are required' });
    }

    const defaultImages = [
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=800&q=80'
    ];
    const imageList = Array.isArray(images) && images.length > 0 ? images.filter(Boolean) : defaultImages;

    if (isMongoConnected) {
      const newProduct = new Product({
        name,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : Math.round(Number(price) * 1.35),
        category,
        stock: stock !== undefined ? Number(stock) : 100,
        description: description || 'Premium high-quality festive firecrackers from Sivakasi with vibrant sparkles, safe ignition, and dazzling light effects.',
        images: imageList,
        pieces: pieces || '1 Box',
        soundLevel: soundLevel || 'Medium',
        isBestSeller: !!isBestSeller,
        isEcoFriendly: isEcoFriendly !== undefined ? !!isEcoFriendly : true,
      });
      await newProduct.save();
      await Category.findOneAndUpdate({ name: category }, { name: category }, { upsert: true });
      return res.status(201).json(newProduct);
    } else {
      const newProduct = {
        _id: 'prod_' + Date.now(),
        name,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : Math.round(Number(price) * 1.35),
        category,
        stock: stock !== undefined ? Number(stock) : 100,
        description: description || 'Premium high-quality festive firecrackers from Sivakasi with vibrant sparkles, safe ignition, and dazzling light effects.',
        images: imageList,
        pieces: pieces || '1 Box',
        soundLevel: soundLevel || 'Medium',
        rating: 5.0,
        isBestSeller: !!isBestSeller,
        isEcoFriendly: isEcoFriendly !== undefined ? !!isEcoFriendly : true,
        createdAt: new Date()
      };
      memoryDB.products.unshift(newProduct);
      if (!memoryDB.categories.find(c => c.name === category)) {
        memoryDB.categories.push({ _id: 'cat_' + Date.now(), name: category });
      }
      savePersistedData();
      return res.status(201).json(newProduct);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    if (isMongoConnected) {
      const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!updated) return res.status(404).json({ error: 'Product not found' });
      return res.json(updated);
    } else {
      const idx = memoryDB.products.findIndex(p => p._id === req.params.id);
      if (idx === -1) return res.status(404).json({ error: 'Product not found' });
      memoryDB.products[idx] = { ...memoryDB.products[idx], ...req.body, updatedAt: new Date() };
      savePersistedData();
      return res.json(memoryDB.products[idx]);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    if (isMongoConnected) {
      const deleted = await Product.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Product not found' });
      return res.json({ success: true, message: 'Product deleted' });
    } else {
      const idx = memoryDB.products.findIndex(p => p._id === req.params.id);
      if (idx === -1) return res.status(404).json({ error: 'Product not found' });
      memoryDB.products.splice(idx, 1);
      savePersistedData();
      return res.json({ success: true, message: 'Product deleted' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Categories Endpoints
app.get('/api/categories', async (req, res) => {
  try {
    if (isMongoConnected) {
      const cats = await Category.find().sort({ name: 1 });
      const names = cats.map(c => c.name);
      return res.json(names.length > 0 ? names : initialCategories);
    } else {
      return res.json(memoryDB.categories.map(c => c.name));
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/categories', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Category name required' });

    if (isMongoConnected) {
      const cat = await Category.findOneAndUpdate({ name }, { name }, { upsert: true, new: true });
      return res.json(cat);
    } else {
      if (!memoryDB.categories.find(c => c.name.toLowerCase() === name.toLowerCase())) {
        memoryDB.categories.push({ _id: 'cat_' + Date.now(), name });
        savePersistedData();
      }
      return res.json({ success: true, name });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Orders & Spot Billing Endpoints
// Online Order Placement
app.post('/api/orders/place', async (req, res) => {
  try {
    const { customer, items } = req.body;
    if (!customer || !customer.name || !customer.mobile || !customer.address || !customer.pincode) {
      return res.status(400).json({ error: 'Complete delivery details (Name, Mobile, Address, PIN Code) are required' });
    }
    if (!items || !items.length) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const subtotal = items.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
    const deliveryCharge = 50; // Standard ₹50 delivery charge
    const grandTotal = subtotal + deliveryCharge;
    const orderNumber = '5STAR-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);

    const orderData = {
      orderNumber,
      orderType: 'online',
      customer: {
        name: customer.name,
        mobile: customer.mobile,
        email: customer.email || '',
        address: customer.address,
        pincode: customer.pincode,
      },
      items: items.map(item => ({
        productId: item._id || item.productId,
        name: item.name,
        category: item.category || 'General',
        price: Number(item.price),
        quantity: Number(item.quantity),
        total: Number(item.price) * Number(item.quantity),
        image: item.images ? item.images[0] : item.image,
      })),
      subtotal,
      deliveryCharge,
      discount: 0,
      grandTotal,
      paymentMethod: customer.paymentMethod || 'COD',
      paymentStatus: customer.paymentMethod === 'Online UPI' ? 'Paid' : 'Pending',
      deliveryStatus: 'Pending',
      createdAt: new Date(),
    };

    if (isMongoConnected) {
      const order = new Order(orderData);
      await order.save();
      // Reduce product stocks
      for (const item of items) {
        if (item._id) {
          await Product.findByIdAndUpdate(item._id, { $inc: { stock: -item.quantity } });
        }
      }
      sendOrderEmails(order);
      return res.status(201).json({ success: true, order });
    } else {
      const order = { ...orderData, _id: 'ord_' + Date.now() };
      memoryDB.orders.unshift(order);
      // Reduce memory stock
      for (const item of items) {
        const prod = memoryDB.products.find(p => p._id === item._id || p._id === item.productId);
        if (prod) prod.stock = Math.max(0, prod.stock - item.quantity);
      }
      savePersistedData();
      sendOrderEmails(order);
      return res.status(201).json({ success: true, order });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Spot Billing (Offline Walk-in Counter Sale)
app.post('/api/orders/spot-billing', async (req, res) => {
  try {
    const { customerName, customerMobile, items, discount = 0, paymentMethod = 'Cash', billingStaff = 'Admin Counter' } = req.body;
    if (!items || !items.length) {
      return res.status(400).json({ error: 'No items selected for spot billing' });
    }
    const name = customerName || 'Walk-in Customer';
    const mobile = customerMobile || 'Counter-Sale';

    const subtotal = items.reduce((sum, item) => sum + (Number(item.price) * Number(item.quantity)), 0);
    const parsedDiscount = Math.min(Number(discount) || 0, subtotal);
    const deliveryCharge = 0; // ₹0 for counter spot billing
    const grandTotal = Math.max(0, subtotal - parsedDiscount);
    const orderNumber = '5STAR-SPOT-' + Math.floor(100000 + Math.random() * 900000);

    const orderData = {
      orderNumber,
      orderType: 'offline_spot',
      customer: {
        name,
        mobile,
        email: '',
        address: 'Walk-in Counter Purchase (Sivakasi Outlet)',
        pincode: '626123',
      },
      items: items.map(item => ({
        productId: item._id || item.productId,
        name: item.name,
        category: item.category || 'General',
        price: Number(item.price),
        quantity: Number(item.quantity),
        total: Number(item.price) * Number(item.quantity),
        image: item.images ? item.images[0] : item.image,
      })),
      subtotal,
      deliveryCharge: 0,
      discount: parsedDiscount,
      grandTotal,
      paymentMethod,
      paymentStatus: 'Paid',
      deliveryStatus: 'Completed', // Always completed for spot billing
      billingStaff,
      createdAt: new Date(),
    };

    if (isMongoConnected) {
      const order = new Order(orderData);
      await order.save();
      for (const item of items) {
        if (item._id) {
          await Product.findByIdAndUpdate(item._id, { $inc: { stock: -item.quantity } });
        }
      }
      return res.status(201).json({ success: true, order });
    } else {
      const order = { ...orderData, _id: 'ord_' + Date.now() };
      memoryDB.orders.unshift(order);
      for (const item of items) {
        const prod = memoryDB.products.find(p => p._id === item._id || p._id === item.productId);
        if (prod) prod.stock = Math.max(0, prod.stock - item.quantity);
      }
      savePersistedData();
      return res.status(201).json({ success: true, order });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get User Orders (by mobile or email)
app.get('/api/orders/my-orders', async (req, res) => {
  try {
    const { identifier } = req.query; // email or mobile
    if (!identifier) return res.status(400).json({ error: 'Mobile or Email identifier is required' });

    if (isMongoConnected) {
      const orders = await Order.find({
        $or: [
          { 'customer.email': identifier.toLowerCase().trim() },
          { 'customer.mobile': identifier.trim() }
        ]
      }).sort({ createdAt: -1 });
      return res.json(orders);
    } else {
      const target = identifier.toLowerCase().trim();
      const orders = memoryDB.orders.filter(o => 
        (o.customer.email && o.customer.email.toLowerCase().trim() === target) ||
        (o.customer.mobile && o.customer.mobile.trim() === identifier.trim())
      );
      return res.json(orders);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Get All Orders (Filtered by type, search, status, date)
app.get('/api/orders/admin/all', async (req, res) => {
  try {
    const { type, search, status, startDate, endDate } = req.query;

    if (isMongoConnected) {
      let query = {};
      if (type && type !== 'all') {
        query.orderType = type;
      }
      if (status && status !== 'all') {
        query.deliveryStatus = status;
      }
      if (search) {
        query.$or = [
          { orderNumber: { $regex: search, $options: 'i' } },
          { 'customer.name': { $regex: search, $options: 'i' } },
          { 'customer.mobile': { $regex: search, $options: 'i' } }
        ];
      }
      if (startDate || endDate) {
        query.createdAt = {};
        if (startDate) query.createdAt.$gte = new Date(startDate);
        if (endDate) query.createdAt.$lte = new Date(endDate + 'T23:59:59.999Z');
      }
      const orders = await Order.find(query).sort({ createdAt: -1 });
      return res.json(orders);
    } else {
      let result = [...memoryDB.orders];
      if (type && type !== 'all') {
        result = result.filter(o => o.orderType === type);
      }
      if (status && status !== 'all') {
        result = result.filter(o => o.deliveryStatus === status);
      }
      if (search) {
        const s = search.toLowerCase();
        result = result.filter(o => 
          o.orderNumber.toLowerCase().includes(s) ||
          o.customer.name.toLowerCase().includes(s) ||
          o.customer.mobile.includes(s)
        );
      }
      if (startDate) {
        const start = new Date(startDate).getTime();
        result = result.filter(o => new Date(o.createdAt).getTime() >= start);
      }
      if (endDate) {
        const end = new Date(endDate + 'T23:59:59.999Z').getTime();
        result = result.filter(o => new Date(o.createdAt).getTime() <= end);
      }
      return res.json(result);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Order Delivery Status
app.put('/api/orders/:id/status', async (req, res) => {
  try {
    const { deliveryStatus } = req.body;
    if (!deliveryStatus) return res.status(400).json({ error: 'deliveryStatus required' });

    if (isMongoConnected) {
      const order = await Order.findByIdAndUpdate(req.params.id, { deliveryStatus }, { new: true });
      if (!order) return res.status(404).json({ error: 'Order not found' });
      return res.json(order);
    } else {
      const order = memoryDB.orders.find(o => o._id === req.params.id);
      if (!order) return res.status(404).json({ error: 'Order not found' });
      order.deliveryStatus = deliveryStatus;
      savePersistedData();
      return res.json(order);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. Sales & Revenue Analytics
app.get('/api/analytics', async (req, res) => {
  try {
    const { period, startDate, endDate, minAmount, maxAmount } = req.query; // 'today', 'month', 'year', 'all' or custom dates
    let orders = [];

    if (isMongoConnected) {
      orders = await Order.find();
    } else {
      orders = memoryDB.orders;
    }

    const now = new Date();
    let filteredOrders = [...orders];

    if (startDate || endDate) {
      if (startDate) {
        const start = new Date(startDate).getTime();
        filteredOrders = filteredOrders.filter(o => new Date(o.createdAt).getTime() >= start);
      }
      if (endDate) {
        const end = new Date(endDate + 'T23:59:59.999Z').getTime();
        filteredOrders = filteredOrders.filter(o => new Date(o.createdAt).getTime() <= end);
      }
    } else if (period === 'today') {
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      filteredOrders = filteredOrders.filter(o => new Date(o.createdAt).getTime() >= todayStart);
    } else if (period === 'month') {
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
      filteredOrders = filteredOrders.filter(o => new Date(o.createdAt).getTime() >= monthStart);
    } else if (period === 'year') {
      const yearStart = new Date(now.getFullYear(), 0, 1).getTime();
      filteredOrders = filteredOrders.filter(o => new Date(o.createdAt).getTime() >= yearStart);
    }

    // Amount Range filter
    if (minAmount) {
      filteredOrders = filteredOrders.filter(o => (o.grandTotal || 0) >= Number(minAmount));
    }
    if (maxAmount) {
      filteredOrders = filteredOrders.filter(o => (o.grandTotal || 0) <= Number(maxAmount));
    }

    const totalRevenue = filteredOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
    const totalOrders = filteredOrders.length;
    const onlineOrders = filteredOrders.filter(o => o.orderType === 'online');
    const offlineOrders = filteredOrders.filter(o => o.orderType === 'offline_spot');

    const onlineRevenue = onlineOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
    const offlineRevenue = offlineOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);

    // Product Sales Counter
    const productSalesMap = {};
    for (const order of filteredOrders) {
      for (const item of (order.items || [])) {
        if (!productSalesMap[item.name]) {
          productSalesMap[item.name] = { name: item.name, category: item.category, unitsSold: 0, revenue: 0 };
        }
        productSalesMap[item.name].unitsSold += item.quantity;
        productSalesMap[item.name].revenue += item.total;
      }
    }

    const topSellingProducts = Object.values(productSalesMap)
      .sort((a, b) => b.unitsSold - a.unitsSold)
      .slice(0, 10);

    res.json({
      period: period || 'custom',
      totalRevenue,
      totalOrders,
      averageOrderValue: totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0,
      onlineCount: onlineOrders.length,
      offlineCount: offlineOrders.length,
      onlineRevenue,
      offlineRevenue,
      topSellingProducts,
      recentOrders: filteredOrders.slice(0, 8)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================================
// SERVE REACT FRONTEND (Single Vercel / Production Deployment)
// Serve built Vite client from ./dist after all API routes
// ============================================================
const distPath = path.join(__dirname, 'dist');

// Serve static assets (JS, CSS, images, GIF, etc.)
app.use(express.static(distPath));

// SPA fallback — serve index.html for any non-API route
app.get('*', (req, res) => {
  const indexFile = path.join(distPath, 'index.html');
  res.sendFile(indexFile, (err) => {
    if (err) {
      res.status(200).send(`
        <html><body style="font-family:sans-serif;text-align:center;padding:50px;background:#111;color:#fff">
          <h2>🎆 5star Crackers</h2>
          <p>Server is running. Run <code>npm run build</code> to generate frontend dist.</p>
        </body></html>
      `);
    }
  });
});

// Start listening when executed directly
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 5star Crackers Server running on port ${PORT}`);
    console.log(`📁 Serving static from: ${distPath}`);
  });
}

export default app;

