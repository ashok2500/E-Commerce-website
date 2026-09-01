import React from 'react';

export default function LoadingSpinner({ text = 'Loading 5star Crackers...' }) {
  return (
    <div className="logo-loader-container">
      <div className="logo-loader-wrapper">
        <div className="logo-loader-ring"></div>
        <img src="/logo.png" alt="5star Crackers Logo" className="logo-loader-img" />
      </div>
      {text && (
        <p style={{ marginTop: '16px', fontSize: '0.9rem', color: 'var(--accent-gold)', fontWeight: 600, letterSpacing: '0.5px' }}>
          {text}
        </p>
      )}
    </div>
  );
}
