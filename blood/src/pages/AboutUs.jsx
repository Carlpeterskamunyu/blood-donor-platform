import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import { HeartOutlined, TeamOutlined, TrophyOutlined, GlobalOutlined } from '@ant-design/icons';
import { useLanguage } from '../i18n/LanguageContext';
import { PageHero, SectionHeader } from '../components/layout';

const VALUES = [
  { icon: <HeartOutlined />, key: 'stat1', accent: 'crimson' },
  { icon: <TeamOutlined />, key: 'stat2', accent: 'crimson' },
  { icon: <TrophyOutlined />, key: 'stat3', accent: 'gold' },
  { icon: <GlobalOutlined />, key: 'stat4', accent: 'teal' },
];

function AboutUs() {
  const { t } = useLanguage();

  return (
    <div className="lf-page">
      <PageHero
        badge="LifeFlow"
        title={t.about.title}
        subtitle={t.about.subtitle}
      />

      <section className="lf-section">
        <div className="lf-card lf-card-accent">
          <SectionHeader title={t.about.missionTitle} />
          <p style={{ lineHeight: 1.85, color: 'var(--lf-navy-soft)', margin: 0, fontSize: '1.05rem' }}>
            {t.about.missionText}
          </p>
        </div>
      </section>

      <section className="lf-section">
        <SectionHeader title="Our Impact" description="Supporting blood security across Kenya through KNBTS and Kenya Red Cross." />
        <div className="lf-grid-4">
          {VALUES.map((v) => (
            <div className={`lf-stat-card lf-value-card ${v.accent}`} key={v.key}>
              <span className="lf-value-icon">{v.icon}</span>
              <div className="lf-stat-label" style={{ marginTop: 12 }}>{t.about[v.key]}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="lf-section">
        <div className="lf-card lf-card-accent purple" style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '1.1rem', color: 'var(--lf-navy-soft)' }}>
            Built by <strong style={{ color: 'var(--lf-navy)' }}>SandraJoy</strong>
          </p>
        </div>
      </section>

      <div className="lf-cta-strip">
        <h3 style={{ margin: '0 0 8px', color: 'var(--lf-navy)' }}>{t.about.ctaTitle}</h3>
        <p>{t.about.ctaText}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 16 }}>
          <Link to="/register"><Button type="primary" size="large" className="lf-btn-primary">{t.nav.register}</Button></Link>
          <Link to="/contact"><Button size="large">{t.nav.contact}</Button></Link>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
