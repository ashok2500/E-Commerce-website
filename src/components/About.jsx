import React from 'react';
import { Award, ShieldCheck, Sparkles, HeartHandshake, Truck, Factory, Flame, Users } from 'lucide-react';

export default function About({ onExploreProducts }) {
  return (
    <div className="container fade-in" style={{ padding: '40px 20px 70px' }}>
      {/* Header Banner */}
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
          ★ Sivakasi's Premier Fireworks Heritage
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '12px' }}>
          About 5star Crackers
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto', lineHeight: 1.6 }}>
          Founded in the heart of Sivakasi, Tamil Nadu, <strong>5star crackers</strong> brings the authentic brilliance, safety, and joy of genuine Indian festival fireworks directly from factory ovens to your family celebrations.
        </p>
      </div>

      {/* Story & Legacy Section */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '36px',
          alignItems: 'center',
          marginBottom: '60px',
        }}
      >
        <div className="glass-card" style={{ padding: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Factory size={26} color="var(--accent-gold)" />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0 }}>Direct From Sivakasi</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '16px' }}>
            For over two decades, Sivakasi has been the undisputed fireworks capital of India. At <strong>5star crackers</strong>, we eliminate wholesale and retail middlemen commissions, offering factory-direct rates to families across the nation.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
            Every sparkler, multi-shot cake, spinning chakkar, and giant floral fountain is fresh from production, ensuring 100% ignition reliability, maximum burst height, and crisp sound clarity.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '32px', textAlign: 'center' }}>
          <img
            src="/logo.png"
            alt="5star Crackers Legacy"
            style={{ maxHeight: '140px', objectFit: 'contain', margin: '0 auto 16px', filter: 'drop-shadow(0 4px 16px rgba(245, 158, 11, 0.4))' }}
          />
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: '8px' }}>
            Govt. Certified Green Crackers
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            Compliant with CSIR-NEERI green formulation guidelines. Formulated with 30-35% reduced particulate emissions, zero banned chemicals, and safe chemical ignition.
          </p>
        </div>
      </div>

      {/* 4 Pillars of Excellence */}
      <div style={{ marginBottom: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Our Pillars of Trust</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Why families across India celebrate with 5star crackers</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          <div className="glass-card glow-hover" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <Award size={26} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Unmatched Quality</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Hand-picked high-grade pyrotechnic compositions delivering vibrant colors (crimson, emerald, violet, gold) and long-lasting burns.
            </p>
          </div>

          <div className="glass-card glow-hover" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <ShieldCheck size={26} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>100% Certified Safe</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Extensively tested fuses and safe ignition bases to prevent misfires. Safe for family celebrations under adult supervision.
            </p>
          </div>

          <div className="glass-card glow-hover" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <Truck size={26} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Flat ₹50 Delivery</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Flat standard ₹50 shipping fee nationwide via licensed hazardous goods carrier networks with waterproof protective packaging.
            </p>
          </div>

          <div className="glass-card glow-hover" style={{ padding: '24px', textAlign: 'center' }}>
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(225, 29, 72, 0.15)', color: 'var(--accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
              <HeartHandshake size={26} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '8px' }}>Instant Tax Invoices</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              A4 Times New Roman official tax invoice generated and downloaded automatically for both online shopping and counter spot billing.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(225, 29, 72, 0.15) 100%)',
          border: '1px solid var(--border-glow)',
          padding: '36px',
          textAlign: 'center',
          borderRadius: '24px',
        }}
      >
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>
          Ready to Make Your Festivals Memorable?
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '24px' }}>
          Explore our collection of 150+ Sivakasi fireworks, multi-sky shots, and luxury family gift boxes with up to 60% festival discounts.
        </p>
        <button className="btn-primary" onClick={onExploreProducts} style={{ padding: '14px 32px', fontSize: '1rem' }}>
          <Sparkles size={18} /> Shop Crackers Catalog Now
        </button>
      </div>
    </div>
  );
}
