import React, { useState, useEffect } from 'react';
import { Truck, Users, Sparkles, ShieldCheck } from 'lucide-react';

export default function LiveCounter() {
  const [counts, setCounts] = useState({
    orders: 0,
    customers: 0,
    varieties: 0,
    ecoRating: 0,
  });

  const targets = {
    orders: 15420,
    customers: 28500,
    varieties: 150,
    ecoRating: 100,
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds animation
    const steps = 60;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);

      setCounts({
        orders: Math.floor(targets.orders * ease),
        customers: Math.floor(targets.customers * ease),
        varieties: Math.floor(targets.varieties * ease),
        ecoRating: Math.floor(targets.ecoRating * ease),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="container" style={{ margin: '30px auto' }}>
      <div className="counter-grid">
        {/* Card 1: Orders Delivered */}
        <div className="counter-card">
          <div className="counter-icon">
            <Truck size={24} />
          </div>
          <div className="counter-number">
            {counts.orders.toLocaleString('en-IN')}+
          </div>
          <div className="counter-label">Orders Safely Delivered</div>
        </div>

        {/* Card 2: Happy Families */}
        <div className="counter-card">
          <div className="counter-icon" style={{ background: 'rgba(225, 29, 72, 0.15)', color: '#e11d48' }}>
            <Users size={24} />
          </div>
          <div className="counter-number" style={{ background: 'var(--gradient-fire)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {counts.customers.toLocaleString('en-IN')}+
          </div>
          <div className="counter-label">Happy Festive Families</div>
        </div>

        {/* Card 3: Cracker Varieties */}
        <div className="counter-card">
          <div className="counter-icon" style={{ background: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4' }}>
            <Sparkles size={24} />
          </div>
          <div className="counter-number">
            {counts.varieties}+
          </div>
          <div className="counter-label">Cracker & Aerial Varieties</div>
        </div>

        {/* Card 4: Eco-Friendly Rating */}
        <div className="counter-card">
          <div className="counter-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <ShieldCheck size={24} />
          </div>
          <div className="counter-number" style={{ color: '#10b981', WebkitTextFillColor: '#10b981' }}>
            {counts.ecoRating}%
          </div>
          <div className="counter-label">Govt. Green Certified</div>
        </div>
      </div>
    </section>
  );
}
