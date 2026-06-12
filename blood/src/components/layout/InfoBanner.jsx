import React from 'react';

const TONES = {
  info: { bg: '#eef4ff', border: '#c5d9ff', accent: '#2980b9' },
  success: { bg: '#eefaf6', border: '#b8ead9', accent: '#16a085' },
  warning: { bg: '#fff8eb', border: '#fde0a8', accent: '#f39c12' },
  critical: { bg: '#fef2f2', border: '#fcc', accent: '#c0392b' },
};

export default function InfoBanner({ tone = 'info', title, children, icon }) {
  const t = TONES[tone] || TONES.info;
  return (
    <div className="lf-info-banner" style={{ background: t.bg, borderColor: t.border, borderLeftColor: t.accent }}>
      {icon && <span className="lf-info-banner-icon">{icon}</span>}
      <div>
        {title && <strong>{title}</strong>}
        {children && <div className="lf-info-banner-body">{children}</div>}
      </div>
    </div>
  );
}
