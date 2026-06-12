import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import { ArrowRightOutlined, HeartOutlined, ExperimentOutlined } from '@ant-design/icons';
import '../css/BloodEducation.css';

const BLOOD_TYPES = [
  {
    type: 'O+', group: 'o', rh: 'Rh+', rhLabel: 'Positive',
    antigens: 'O (neither A nor B)',
    canDonateTo: ['O+', 'A+', 'B+', 'AB+'],
    canReceiveFrom: ['O+', 'O-'],
    percentage: 37,
    description: 'The most common blood type. Often called a universal red cell donor among Rh-positive patients.',
  },
  {
    type: 'O-', group: 'o', rh: 'Rh-', rhLabel: 'Negative',
    antigens: 'O (neither A nor B)',
    canDonateTo: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'],
    canReceiveFrom: ['O-'],
    percentage: 6,
    description: 'Universal donor for red blood cells. Critically needed in emergencies when type is unknown.',
    universalDonor: true,
  },
  {
    type: 'A+', group: 'a', rh: 'Rh+', rhLabel: 'Positive',
    antigens: 'A antigen',
    canDonateTo: ['A+', 'AB+'],
    canReceiveFrom: ['O+', 'O-', 'A+', 'A-'],
    percentage: 34,
    description: 'Can donate red cells to A and AB patients. One of the most frequently needed types.',
  },
  {
    type: 'A-', group: 'a', rh: 'Rh-', rhLabel: 'Negative',
    antigens: 'A antigen',
    canDonateTo: ['A+', 'A-', 'AB+', 'AB-'],
    canReceiveFrom: ['O-', 'A-'],
    percentage: 6,
    description: 'Especially important for Rh-negative patients, including during pregnancy.',
  },
  {
    type: 'B+', group: 'b', rh: 'Rh+', rhLabel: 'Positive',
    antigens: 'B antigen',
    canDonateTo: ['B+', 'AB+'],
    canReceiveFrom: ['O+', 'O-', 'B+', 'B-'],
    percentage: 9,
    description: 'Less common but vital for B and AB patients needing transfusions.',
  },
  {
    type: 'B-', group: 'b', rh: 'Rh-', rhLabel: 'Negative',
    antigens: 'B antigen',
    canDonateTo: ['B+', 'B-', 'AB+', 'AB-'],
    canReceiveFrom: ['O-', 'B-'],
    percentage: 1,
    description: 'Among the rarest types. High demand relative to supply.',
  },
  {
    type: 'AB+', group: 'ab', rh: 'Rh+', rhLabel: 'Positive',
    antigens: 'A and B antigens',
    canDonateTo: ['AB+'],
    canReceiveFrom: ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'],
    percentage: 4,
    description: 'Universal plasma donor. Can receive red cells from any Rh-compatible donor.',
    universalRecipient: true,
  },
  {
    type: 'AB-', group: 'ab', rh: 'Rh-', rhLabel: 'Negative',
    antigens: 'A and B antigens',
    canDonateTo: ['AB+', 'AB-'],
    canReceiveFrom: ['O-', 'A-', 'B-', 'AB-'],
    percentage: 1,
    description: 'The rarest blood type. Extremely valuable for Rh-negative AB patients.',
  },
];

const GROUP_GRADIENT = {
  o: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)',
  a: 'linear-gradient(135deg, #3498db 0%, #2980b9 100%)',
  b: 'linear-gradient(135deg, #16a085 0%, #1abc9c 100%)',
  ab: 'linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)',
};

const HERO_STATS = [
  { value: '8', label: 'ABO/Rh combinations' },
  { value: '4', label: 'Main blood groups' },
  { value: 'O−', label: 'Universal donor' },
  { value: 'AB+', label: 'Universal recipient' },
];

const ALL_TYPES = BLOOD_TYPES.map((b) => b.type);

function canDonate(from, to) {
  const donor = BLOOD_TYPES.find((b) => b.type === from);
  return donor?.canDonateTo.includes(to) ?? false;
}

function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function Reveal({ children, className = '', as: Tag = 'div' }) {
  const [ref, visible] = useReveal();
  return (
    <Tag ref={ref} className={`blood-edu-reveal${visible ? ' is-visible' : ''} ${className}`.trim()}>
      {children}
    </Tag>
  );
}

function TypeDetail({ active }) {
  return (
    <div key={active.type} className="blood-edu-detail blood-edu-detail-animate">
      <div
        className={`blood-edu-detail-badge group-${active.group}`}
        style={{ background: GROUP_GRADIENT[active.group] }}
      >
        <div className="blood-edu-badge-glow" aria-hidden />
        <div className="type-label">{active.type}</div>
        <div className="rh-label">{active.rhLabel} · {active.rh}</div>
        <div className="pop-label">{active.percentage}%</div>
        <div className="pop-text">of the population</div>
      </div>
      <div className="blood-edu-detail-body">
        <h3>{active.type} — Group {active.type.replace(/[+-]/, '')}</h3>
        <p>{active.description}</p>
        <div className="blood-edu-detail-meta">
          <span className="blood-edu-meta-tag">Antigens: {active.antigens}</span>
          <span className="blood-edu-meta-tag">Rh factor: {active.rhLabel}</span>
          {active.universalDonor && <span className="blood-edu-meta-tag special">Universal donor</span>}
          {active.universalRecipient && <span className="blood-edu-meta-tag special">Universal recipient</span>}
        </div>
        <div className="blood-edu-compat-row">
          <div className="blood-edu-compat-box donate">
            <h4><HeartOutlined /> Can donate to</h4>
            <div className="blood-edu-tag-list">
              {active.canDonateTo.map((t, idx) => (
                <span
                  key={t}
                  className="blood-edu-type-tag"
                  style={{ '--blood-tag-delay': `${idx * 0.05}s` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="blood-edu-compat-box receive">
            <h4><ExperimentOutlined /> Can receive from</h4>
            <div className="blood-edu-tag-list">
              {active.canReceiveFrom.map((t, idx) => (
                <span
                  key={t}
                  className={`blood-edu-type-tag${t === active.type ? ' highlight' : ''}`}
                  style={{ '--blood-tag-delay': `${idx * 0.05}s` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BloodEducation() {
  const [selected, setSelected] = useState('O+');
  const active = BLOOD_TYPES.find((b) => b.type === selected) || BLOOD_TYPES[0];

  const matrix = useMemo(
    () => ALL_TYPES.map((donor) => ({
      donor,
      cells: ALL_TYPES.map((recipient) => canDonate(donor, recipient)),
    })),
    [],
  );

  const selectType = (type) => {
    setSelected(type);
    document.getElementById('blood-type-detail')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className="lf-page blood-edu">
      <div className="lf-hero blood-edu-hero">
        <div className="blood-edu-hero-bg" aria-hidden />
        <h1 className="blood-edu-hero-title">Understanding Blood Types</h1>
        <p className="blood-edu-hero-sub">Explore ABO groups, Rh factors, and who you can help — or who can help you.</p>
        <div className="blood-edu-hero-stats">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="blood-edu-stat-pill"
              style={{ '--blood-stat-delay': `${0.15 + idx * 0.1}s` }}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="blood-edu-section">
        <Reveal>
          <h2 className="blood-edu-section-title">Explore your type</h2>
          <p className="blood-edu-section-desc">Select a blood type to see compatibility, population data, and donation impact.</p>
        </Reveal>

        <div className="blood-edu-type-nav">
          {BLOOD_TYPES.map((b, idx) => (
            <button
              key={b.type}
              type="button"
              className={`blood-edu-type-btn type-${b.group}${selected === b.type ? ' active' : ''}`}
              style={{ '--blood-nav-delay': `${idx * 0.05}s` }}
              onClick={() => selectType(b.type)}
            >
              {b.type}
            </button>
          ))}
        </div>

        <div id="blood-type-detail">
          <TypeDetail active={active} />
        </div>

        <div className="blood-edu-grid">
          {BLOOD_TYPES.map((b, idx) => (
            <Reveal
              key={b.type}
              as="div"
              className={`blood-edu-mini-card group-${b.group}${selected === b.type ? ' selected' : ''}`}
            >
              <div
                role="button"
                tabIndex={0}
                className="blood-edu-mini-inner"
                style={{ '--blood-card-delay': `${idx * 0.06}s` }}
                onClick={() => selectType(b.type)}
                onKeyDown={(e) => e.key === 'Enter' && selectType(b.type)}
              >
                <div className="blood-edu-mini-top">
                  <span className="blood-edu-mini-type">{b.type}</span>
                  <span className="blood-edu-mini-pct">{b.percentage}%</span>
                </div>
                <p className="blood-edu-mini-desc">{b.description}</p>
                <div className="blood-edu-pop-bar">
                  <div
                    className={`blood-edu-pop-fill group-${b.group}${selected === b.type ? ' is-active' : ''}`}
                    style={{ '--blood-pop-target': `${b.percentage}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="blood-edu-section">
        <h2 className="blood-edu-section-title">Donor → recipient matrix</h2>
        <p className="blood-edu-section-desc">
          Green cells mean the donor row can give to the recipient column.
          {selected && ` Highlighting ${selected}.`}
        </p>
        <div className="blood-edu-matrix-wrap">
          <table className="blood-edu-matrix">
            <thead>
              <tr>
                <th className="row-header">Donor ↓ / Recipient →</th>
                {ALL_TYPES.map((t) => (
                  <th key={t} className={t === selected ? 'col-highlight' : ''}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((row, rowIdx) => (
                <tr key={row.donor} className={row.donor === selected ? 'row-highlight' : ''}>
                  <th className="row-header">{row.donor}</th>
                  {row.cells.map((ok, i) => {
                    const recipient = ALL_TYPES[i];
                    const isFocus = row.donor === selected || recipient === selected;
                    return (
                      <td
                        key={recipient}
                        className={`${ok ? 'yes' : 'no'}${isFocus ? ' focus' : ''}${ok && row.donor === selected ? ' pulse' : ''}`}
                        style={{ '--blood-cell-delay': `${(rowIdx * 8 + i) * 0.015}s` }}
                      >
                        {ok ? '✓' : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal as="section" className="blood-edu-section">
        <h2 className="blood-edu-section-title">The Rh factor</h2>
        <p className="blood-edu-section-desc">Rh (Rhesus) is a separate protein on red cells — positive or negative.</p>
        <div className="blood-edu-rh-grid">
          <div className="blood-edu-rh-card positive">
            <div className="blood-edu-rh-icon">➕</div>
            <h3>Rh positive (Rh+)</h3>
            <p>About 85% of people have the Rh D antigen on their red blood cells.</p>
            <div className="blood-edu-rh-note">Rh+ patients can receive from Rh+ or Rh− donors (for most components).</div>
          </div>
          <div className="blood-edu-rh-card negative">
            <div className="blood-edu-rh-icon">➖</div>
            <h3>Rh negative (Rh−)</h3>
            <p>About 15% of people lack the Rh D antigen — a smaller but critical donor pool.</p>
            <div className="blood-edu-rh-note">Rh− patients should receive Rh− blood to prevent dangerous immune reactions.</div>
          </div>
        </div>
      </Reveal>

      <Reveal className="blood-edu-callouts">
        <div className="blood-edu-callout donor">
          <span className="blood-edu-callout-icon" aria-hidden>🩸</span>
          <h3>Universal donor: O−</h3>
          <p>In emergencies when there is no time to cross-match, O− red cells can save lives when every minute counts.</p>
        </div>
        <div className="blood-edu-callout recipient">
          <span className="blood-edu-callout-icon" aria-hidden>💜</span>
          <h3>Universal recipient: AB+</h3>
          <p>AB+ patients can receive red cells from any ABO/Rh type, making diverse donor pools essential for everyone else.</p>
        </div>
      </Reveal>

      <Reveal className="blood-edu-cta">
        <h3 className="lf-card-title">Know your type?</h3>
        <p>Find out if you are eligible to donate and schedule your first appointment.</p>
        <Link to="/eligibility-checker">
          <Button type="primary" size="large" className="lf-btn-primary blood-edu-cta-btn" icon={<ArrowRightOutlined />}>
            Check Eligibility
          </Button>
        </Link>
      </Reveal>
    </div>
  );
}

export default BloodEducation;
