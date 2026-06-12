import React from 'react';

export default function SectionHeader({ title, description, action }) {
  return (
    <div className="lf-section-header">
      <div>
        <h2 className="lf-section-title">{title}</h2>
        {description && <p className="lf-section-desc">{description}</p>}
      </div>
      {action && <div className="lf-section-action">{action}</div>}
    </div>
  );
}
