import React from 'react';
import HeroBanner from './HeroBanner';
import LiveCounter from './LiveCounter';
import ProductCard from './ProductCard';
import { Sparkles, ArrowRight, ShieldCheck, Flame, Zap, Award, Truck, CheckCircle2, Star } from 'lucide-react';

export default function Home({
  products,
  onAddToCart,
  onQuickView,
  onNavigateProducts,
  onSelectCategory,
  isDarkMode,
}) {
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 6);

  const categoryFeatures = [
    { name: 'Sparklers', desc: 'Golden & multi-color hand sparklers for kids & adults', img: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=600&q=80', count: '15+ Types' },
    { name: 'Ground Chakkars', desc: 'High-speed spinning wheels of golden sparks', img: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80', count: '10+ Types' },
    { name: 'Flower Pots', desc: 'Gigantic upright fountains up to 20 feet high', img: 'https://images.unsplash.com/photo-1498931299472-f7a63a5a1cfa?auto=format&fit=crop&w=600&q=80', count: '12+ Types' },
    { name: 'Multi-Sky Shots (12-240 Shots)', desc: 'Grand aerial multi-burst shows for night sky', img: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&w=600&q=80', count: '25+ Cakes' },
  ];

  const testimonials = [
    { name: 'Suresh Narayanan', loc: 'Chennai', review: 'Ordered the 120 Shots Royal Sivakasi Galaxy Wonder. The sky show was breathtaking! The ₹50 delivery and instant invoice were super smooth.', rating: 5 },
    { name: 'Priya Sundaram', loc: 'Coimbatore', review: 'Eco-friendly sparklers and flower pots are genuine Sivakasi quality. The counter spot billing at their depot was lightning fast!', rating: 5 },
    { name: 'Anand V.', loc: 'Bangalore', review: 'Complete 45-variety family VIP gift box was worth every rupee. Arrived in sturdy packaging with all safety instructions.', rating: 5 }
  ];

  return (
    <div className="fade-in">
      {/* 1. Hero Banner */}
      <HeroBanner
        onShopNow={onNavigateProducts}
        onExploreCombos={() => onSelectCategory('Mega Festive Gift Boxes')}
        isDarkMode={isDarkMode}
      />

      {/* 2. Live Increasing Counters directly under banner */}
      <LiveCounter />

      {/* 3. Featured Categories Grid */}
      <section className="container" style={{ margin: '50px auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
              ✦ Sivakasi Collections
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Explore Festive Categories</h2>
          </div>
          <button
            className="btn-outline-gold"
            onClick={onNavigateProducts}
            style={{ fontSize: '0.9rem' }}
          >
            View All Categories <ArrowRight size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {categoryFeatures.map((cat, idx) => (
            <div
              key={idx}
              className="glass-card"
              onClick={() => onSelectCategory(cat.name)}
              style={{
                cursor: 'pointer',
                padding: '16px',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
              }}
            >
              <div
                style={{
                  height: '150px',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  marginBottom: '14px',
                  position: 'relative',
                }}
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(0,0,0,0.75)',
                    backdropFilter: 'blur(6px)',
                    color: 'var(--accent-gold)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  {cat.count}
                </span>
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '6px' }}>{cat.name}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px', flexGrow: 1 }}>
                {cat.desc}
              </p>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                Browse Collection →
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Best Seller Crackers */}
      <section className="container" style={{ margin: '60px auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--accent-red)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Flame size={16} /> Top Demand Celebrations
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Best Selling Firecrackers</h2>
          </div>
          <button className="btn-primary" onClick={onNavigateProducts}>
            Shop Complete Store <ArrowRight size={16} />
          </button>
        </div>

        <div className="products-grid">
          {bestSellers.map((prod) => (
            <ProductCard
              key={prod._id}
              product={prod}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>

      {/* 5. Special Festive Promotional Banner */}
      <section className="container" style={{ margin: '60px auto' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #991b1b 0%, #d97706 100%)',
            borderRadius: '24px',
            padding: '40px 30px',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            boxShadow: '0 16px 36px rgba(225, 29, 72, 0.3)',
          }}
        >
          <div style={{ maxWidth: '600px' }}>
            <span style={{ background: 'rgba(0,0,0,0.3)', padding: '4px 12px', borderRadius: '9999px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.5px' }}>
              ★ SIVAKASI DIRECT DISPATCH
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 900, marginTop: '10px', marginBottom: '8px', color: '#fff' }}>
              Special Festive Family Combos
            </h2>
            <p style={{ fontSize: '0.95rem', opacity: 0.9 }}>
              Get our 45-piece luxury family celebration hamper with sparklers, fountains, aerial sky shots & novelty items at huge discount. Flat ₹50 delivery nationwide!
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={onNavigateProducts}
              style={{
                background: '#fff',
                color: '#991b1b',
                fontWeight: 800,
                padding: '12px 24px',
                borderRadius: 'var(--radius-md)',
                fontSize: '1rem',
              }}
            >
              Order Family Hamper Now
            </button>
          </div>
        </div>
      </section>

      {/* 6. Why Choose 5star Crackers */}
      <section className="container" style={{ margin: '60px auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase' }}>
            ★ The 5star Advantage
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '4px' }}>
            Why Thousands Choose 5star Crackers
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div className="glass-card" style={{ textAlign: 'center' }}>
            <Award size={36} color="var(--accent-gold)" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Direct Sivakasi Factory</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              100% authentic Sivakasi fireworks with zero middleman commissions, ensuring maximum freshness and safety.
            </p>
          </div>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <ShieldCheck size={36} color="#10b981" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>100% Green Certified</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              CSIR-NEERI approved eco-friendly green formulations with reduced emissions and safe sparkling chemistry.
            </p>
          </div>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <Truck size={36} color="#06b6d4" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Flat ₹50 Delivery</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Standard flat ₹50 shipping on any order value with specialized hazardous-cargo compliant express dispatch.
            </p>
          </div>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <Zap size={36} color="#e11d48" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>Instant Tax Invoice PDF</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Automatic A4 Times New Roman official tax invoice generation for both online shopping and counter POS billing.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="container" style={{ margin: '60px auto 40px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Festive Customer Reviews</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Real feedback from festive celebrations across India</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: '3px', color: '#f59e0b', marginBottom: '12px' }}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" />
                ))}
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontStyle: 'italic', marginBottom: '16px', flexGrow: 1 }}>
                "{t.review}"
              </p>
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem' }}>{t.name}</strong>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Verified Buyer • {t.loc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
