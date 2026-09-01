import React, { useState } from 'react';
import { Phone, Mail, MessageCircle, MapPin, Clock, Send, Sparkles, CheckCircle2 } from 'lucide-react';

function InstagramIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', mobile: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <div className="container fade-in" style={{ padding: '40px 20px 70px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
          ★ Get in Touch with Us
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '8px' }}>
          Contact 5star Crackers
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '560px', margin: '0 auto' }}>
          Have questions about bulk cracker orders, custom festive packages, or delivery? Reach out to our Sivakasi fireworks experts.
        </p>
      </div>

      {/* Main Grid: 4 Quick Contact Channels + Inquiry Form */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', alignItems: 'start' }}>
        {/* Left: Contact Channels Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* WhatsApp Card */}
          <a
            href="https://wa.me/919876543210?text=Hi%205star%20Crackers%20Team%2C%20I%20want%20to%20know%20more%20about%20firecracker%20orders"
            target="_blank"
            rel="noreferrer"
            className="glass-card glow-hover"
            style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '20px', textDecoration: 'none', borderLeft: '4px solid #25D366' }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(37, 211, 102, 0.15)', color: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MessageCircle size={28} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Direct WhatsApp Chat</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>+91 98765 43210</div>
              <div style={{ fontSize: '0.8rem', color: '#25D366' }}>Click to chat with us instantly →</div>
            </div>
          </a>

          {/* Phone Call Card */}
          <a
            href="tel:+919876543210"
            className="glass-card glow-hover"
            style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '20px', textDecoration: 'none', borderLeft: '4px solid var(--accent-gold)' }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Phone size={26} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Customer Hotline</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>+91 98765 43210 / 04562 220000</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)' }}>Call for direct assistance →</div>
            </div>
          </a>

          {/* Email Support Card */}
          <a
            href="mailto:sales@5starcrackers.com"
            className="glass-card glow-hover"
            style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '20px', textDecoration: 'none', borderLeft: '4px solid var(--accent-red)' }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(225, 29, 72, 0.15)', color: 'var(--accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Mail size={26} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Official Email</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>sales@5starcrackers.com</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-red)' }}>Send an inquiry or price list request →</div>
            </div>
          </a>

          {/* Instagram Card */}
          <a
            href="https://instagram.com/5starcrackers_sivakasi"
            target="_blank"
            rel="noreferrer"
            className="glass-card glow-hover"
            style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '20px', textDecoration: 'none', borderLeft: '4px solid #E1306C' }}
          >
            <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(225, 48, 108, 0.15)', color: '#E1306C', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <InstagramIcon size={28} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Instagram Official</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>@5starcrackers_sivakasi</div>
              <div style={{ fontSize: '0.8rem', color: '#E1306C' }}>Follow us for festive cracker videos & offers →</div>
            </div>
          </a>

          {/* Depot Address */}
          <div className="glass-card" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '14px' }}>
              <MapPin size={22} color="var(--accent-gold)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ fontSize: '1rem', display: 'block', marginBottom: '2px' }}>Sivakasi Factory Depot:</strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  124, Fireworks Main Avenue, Sivakasi Industrial Hub, Tamil Nadu - 626123
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <Clock size={20} color="var(--accent-green)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Open 7 Days a Week: 8:00 AM – 10:00 PM (Festive Season)
              </span>
            </div>
          </div>
        </div>

        {/* Right: Message / Inquiry Form */}
        <div className="glass-card" style={{ padding: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Sparkles size={20} color="var(--accent-gold)" />
            <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Send Us a Message</h3>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            For bulk wedding orders, corporate gift hampers, or custom delivery schedules:
          </p>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <CheckCircle2 size={54} color="#10b981" style={{ margin: '0 auto 16px' }} />
              <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '6px' }}>Thank You!</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Your message has been received. Our team will contact you via WhatsApp/Phone shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="form-input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label className="form-label">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. ramesh@gmail.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Your Requirement / Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us what crackers, combos, or details you need..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="form-textarea"
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '1rem' }}>
                <Send size={18} /> Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
