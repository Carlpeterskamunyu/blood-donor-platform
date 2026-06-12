import React from 'react';
import BrandIcon from '../BrandIcon';

export default function PageHero({ title, subtitle, stats, actions, badge }) {
  return (
    <div className="lf-hero lf-hero-platform">
      <div className="lf-hero-glow" aria-hidden />
      <div className="lf-hero-content">
        <div className="lf-hero-top">
          <BrandIcon size={40} className="lf-hero-icon" />
          {badge && <span className="lf-hero-badge">{badge}</span>}
        </div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {actions && <div className="lf-hero-actions">{actions}</div>}
      </div>
      {stats && stats.length > 0 && (
        <div className="lf-hero-stats">
          {stats.map((s) => (
            <div className="lf-hero-stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
