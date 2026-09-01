import React from 'react';
import { Sparkles, Phone, Mail, MapPin, ShieldAlert, Award, Heart } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        padding: '50px 0 25px',
        marginTop: '60px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '36px',
            marginBottom: '40px',
          }}
        >
          {/* Col 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <img src="/logo.png" alt="5star Crackers" style={{ height: '42px', objectFit: 'contain' }} />
              <span style={{ fontSize: '1.4rem', fontWeight: 800 }} className="brand-text">
                5star crackers
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              Direct factory fireworks from Sivakasi, Tamil Nadu. Delivering certified green eco-friendly crackers with maximum brilliance and safe delight.
            </p>
            <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700 }}>
              🌐 Official Portal: 5starcrackers.vercel.app
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <li>
                <button onClick={() => onNavigate('home')} style={{ background: 'transparent', color: 'inherit' }}>
                  ★ Home Showcase
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} style={{ background: 'transparent', color: 'inherit' }}>
                  ★ Firecracker Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} style={{ background: 'transparent', color: 'inherit' }}>
                  ★ About Our Sivakasi Heritage
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} style={{ background: 'transparent', color: 'inherit' }}>
                  ★ Contact & Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('account')} style={{ background: 'transparent', color: 'inherit' }}>
                  ★ Track Orders & Invoices
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Safety Guidelines */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={18} color="var(--accent-gold)" /> Safety Precautions
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <li>• Always burst crackers in open grounds under adult supervision.</li>
              <li>• Keep a bucket of water & sand ready nearby for emergencies.</li>
              <li>• Wear comfortable cotton clothing while lighting crackers.</li>
              <li>• Never relight a cracker that has failed to ignite.</li>
            </ul>
          </div>

          {/* Col 4: Contact & Depot */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px', color: 'var(--text-primary)' }}>
              Factory Depot & Support
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={16} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>124, Fireworks Main Hub, Sivakasi, Tamil Nadu - 626123</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={16} color="var(--accent-gold)" />
                <span>+91 98765 43210</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={16} color="var(--accent-gold)" />
                <span>sales@5starcrackers.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>
            © {new Date().getFullYear()} <strong>5star crackers</strong>. All Rights Reserved. Sivakasi Depot.
          </div>
          <div>
            Official Web: <a href="https://5starcrackers.vercel.app" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>5starcrackers.vercel.app</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
