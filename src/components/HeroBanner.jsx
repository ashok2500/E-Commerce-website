import React from 'react';
import { Sparkles, ShoppingBag, ShieldCheck, Flame, ArrowRight, Award, Truck } from 'lucide-react';

export default function HeroBanner({ onShopNow, onExploreCombos, isDarkMode }) {
  return (
    <section
      style={{
        position: 'relative',
        padding: '60px 0 40px',
        overflow: 'hidden',
        background: isDarkMode
          ? 'radial-gradient(ellipse at 50% 10%, rgba(245, 158, 11, 0.18) 0%, rgba(9, 11, 16, 0.95) 75%)'
          : 'radial-gradient(ellipse at 50% 20%, #fff7ed 0%, #ffedd5 50%, #fed7aa 100%)',
        borderBottom: '1px solid var(--border-color)',
        transition: 'background 0.3s ease',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            alignItems: 'center',
            gap: '40px',
          }}
        >
          {/* Left Column: Hero Copy & CTA */}
          <div className="fade-in" style={{ zIndex: 2 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                background: isDarkMode ? 'rgba(245, 158, 11, 0.15)' : 'rgba(217, 119, 6, 0.15)',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                borderRadius: 'var(--radius-full)',
                color: 'var(--accent-gold)',
                fontSize: '0.85rem',
                fontWeight: '700',
                marginBottom: '20px',
              }}
            >
              <Flame size={16} /> 2025 FESTIVE MEGA SALE • UP TO 60% OFF
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
                fontWeight: 900,
                lineHeight: 1.15,
                marginBottom: '18px',
                letterSpacing: '-1px',
                color: 'var(--text-primary)',
              }}
            >
              Light Up Your Celebrations with{' '}
              <span
                style={{
                  background: 'var(--gradient-festive)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                5star Crackers
              </span>
            </h1>

            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-secondary)',
                marginBottom: '28px',
                maxWidth: '540px',
                lineHeight: 1.6,
              }}
            >
              Direct factory fireworks from Sivakasi. 100% Eco-Friendly green crackers, premium multi-sky shots, dazzling sparklers & mega family gift boxes delivered safely to your doorstep.
            </p>

            {/* CTA Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '32px' }}>
              <button className="btn-primary" onClick={onShopNow} style={{ padding: '14px 28px', fontSize: '1rem' }}>
                <ShoppingBag size={20} />
                Explore Crackers Catalog
                <ArrowRight size={18} />
              </button>

              <button className="btn-secondary" onClick={onExploreCombos} style={{ padding: '14px 24px', fontSize: '1rem' }}>
                <Sparkles size={18} color="var(--accent-gold)" />
                Festive Gift Combos
              </button>
            </div>

            {/* Highlights Mini Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={18} color="#10b981" /> 100% Eco-Friendly Green Certified
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={18} color="var(--accent-gold)" /> Flat ₹50 All-India Safe Delivery
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={18} color="#e11d48" /> Sivakasi Genuine Quality
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Festive Card Showcase */}
          <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '440px',
                padding: '28px',
                background: isDarkMode
                  ? 'linear-gradient(135deg, rgba(30, 37, 54, 0.85) 0%, rgba(17, 20, 29, 0.95) 100%)'
                  : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(254, 243, 226, 0.95) 100%)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                borderRadius: '28px',
                boxShadow: isDarkMode
                  ? '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(245, 158, 11, 0.2)'
                  : '0 20px 40px rgba(217, 119, 6, 0.15), 0 0 25px rgba(245, 158, 11, 0.2)',
                textAlign: 'center',
              }}
            >
              {/* Floating Star Icon */}
              <div
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '-16px',
                  background: 'var(--gradient-gold)',
                  color: '#000',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  boxShadow: '0 6px 18px rgba(245, 158, 11, 0.6)',
                }}
              >
                ★ 5★
              </div>

              {/* Logo in Banner */}
              <img
                src="/logo.png"
                alt="5star Crackers Branding"
                style={{
                  maxHeight: '140px',
                  objectFit: 'contain',
                  margin: '0 auto 16px',
                  filter: 'drop-shadow(0 4px 16px rgba(245, 158, 11, 0.5))',
                }}
              />

              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px', color: 'var(--text-primary)' }}>
                5STAR FESTIVE BONANZA
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                Experience dazzling aerial fountains, ground chakkars, and whistling sky rockets direct from Sivakasi.
              </p>

              {/* Feature Highlights Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  textAlign: 'left',
                  background: isDarkMode ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.7)',
                  padding: '14px',
                  borderRadius: '16px',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ fontSize: '0.8rem' }}>
                  <div style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>150+ Varieties</div>
                  <div style={{ color: 'var(--text-muted)' }}>Sky shots, Sparklers</div>
                </div>
                <div style={{ fontSize: '0.8rem' }}>
                  <div style={{ color: '#10b981', fontWeight: 700 }}>100% Eco-Safe</div>
                  <div style={{ color: 'var(--text-muted)' }}>Green Certified</div>
                </div>
                <div style={{ fontSize: '0.8rem' }}>
                  <div style={{ color: 'var(--accent-red)', fontWeight: 700 }}>Direct Sivakasi</div>
                  <div style={{ color: 'var(--text-muted)' }}>No Middlemen Markup</div>
                </div>
                <div style={{ fontSize: '0.8rem' }}>
                  <div style={{ color: '#06b6d4', fontWeight: 700 }}>₹50 Delivery</div>
                  <div style={{ color: 'var(--text-muted)' }}>Safe Doorstep Cargo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
