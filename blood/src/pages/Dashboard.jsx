import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import {
  HeartOutlined, TrophyOutlined, AlertOutlined,
  CalendarOutlined, BookOutlined, EnvironmentOutlined,
  HistoryOutlined, IdcardOutlined, MedicineBoxOutlined,
  ThunderboltOutlined, ReadOutlined,
} from '@ant-design/icons';
import Cookies from 'universal-cookie';
import { useLanguage } from '../i18n/LanguageContext';
import { getImpactStats, getEmergencyAlerts, getReminders } from '../api/functions';
import { PageHero, SectionHeader, LoadingPage, InfoBanner } from '../components/layout';

const cookies = new Cookies();

const QUICK_ACTIONS = [
  { to: '/learn/blood-types', icon: <BookOutlined />, labelKey: 'bloodTypes', primary: false },
  { to: '/eligibility-checker', icon: <HeartOutlined />, labelKey: 'eligibility', primary: false },
  { to: '/appointments', icon: <CalendarOutlined />, labelKey: 'appointments', primary: true },
  { to: '/nearby-donors', icon: <EnvironmentOutlined />, labelKey: 'nearby', primary: false },
  { to: '/milestones', icon: <TrophyOutlined />, labelKey: 'milestones', primary: false },
  { to: '/donor-card', icon: <IdcardOutlined />, labelKey: 'donorCard', primary: false },
  { to: '/donation-history', icon: <HistoryOutlined />, labelKey: null, label: 'History', primary: false },
  { to: '/health-insights', icon: <MedicineBoxOutlined />, labelKey: null, label: 'Health', primary: false },
];

function Dashboard() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [personal, setPersonal] = useState(null);
  const [platform, setPlatform] = useState({ totalDonations: 0, livesSaved: 0, totalDonors: 0 });
  const [alerts, setAlerts] = useState([]);
  const [reminder, setReminder] = useState(null);
  const isLoggedIn = !!cookies.get('Authorization');

  useEffect(() => {
    const load = async () => {
      try {
        const [impact, alertData] = await Promise.all([
          getImpactStats(),
          getEmergencyAlerts(),
        ]);
        setPlatform(impact.platform);
        setPersonal(impact.personal);
        setAlerts(alertData.slice(0, 3));
        if (isLoggedIn) {
          const rem = await getReminders();
          setReminder(rem);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [isLoggedIn]);

  if (loading) return <LoadingPage />;

  const stats = personal || {
    donationCount: 0, litersContributed: 0, livesSaved: 0, badges_list: [],
  };

  return (
    <div className="lf-page">
      <PageHero
        badge="LifeFlow Platform"
        title={t.dashboard.welcome}
        subtitle={t.dashboard.subtitle}
        stats={[
          { value: platform.totalDonors || '1,200+', label: 'Donors in Kenya' },
          { value: platform.livesSaved || '3,500+', label: 'Lives Impacted' },
          { value: `${platform.totalDonations || 0}`, label: 'Donations Tracked' },
        ]}
        actions={!isLoggedIn && (
          <Link to="/register">
            <Button size="large" style={{ background: 'white', color: 'var(--lf-crimson)', border: 'none', fontWeight: 700 }}>
              {t.nav.register}
            </Button>
          </Link>
        )}
      />

      {reminder && (
        <InfoBanner
          tone={reminder.isEligibleNow ? 'success' : 'info'}
          icon={<CalendarOutlined />}
          title={reminder.isEligibleNow ? t.dashboard.eligibleNow : t.dashboard.nextEligible}
        >
          {reminder.message}
        </InfoBanner>
      )}

      <section className="lf-section">
        <div className="lf-impact-banner">
          <h2 style={{ margin: '0 0 24px', color: 'white' }}>
            {isLoggedIn ? t.dashboard.yourImpact : t.dashboard.platformImpact}
          </h2>
          <div className="lf-grid-4">
            <div><div className="lf-stat-value">{stats.donationCount ?? 0}</div><div className="lf-stat-label">{t.dashboard.donations}</div></div>
            <div><div className="lf-stat-value">{stats.litersContributed ?? 0}L</div><div className="lf-stat-label">{t.dashboard.liters}</div></div>
            <div><div className="lf-stat-value">{stats.livesSaved ?? 0}</div><div className="lf-stat-label">{t.dashboard.lives}</div></div>
            <div><div className="lf-stat-value">{(stats.badges_list || []).length}</div><div className="lf-stat-label">{t.dashboard.badges}</div></div>
          </div>
        </div>
      </section>

      {alerts.length > 0 && (
        <section className="lf-section">
          <div className="lf-card lf-card-accent">
            <SectionHeader
              title={<><AlertOutlined /> {t.dashboard.urgent}</>}
              description="Critical shortages need immediate response from eligible donors."
            />
            {alerts.map((a) => (
              <div className="lf-alert-row" key={a.id}>
                <span className="lf-type-chip">{a.blood_type}</span>
                <div className="lf-alert-row-info">
                  <strong>{a.hospital_name}</strong>
                  <span>{a.units_needed} units · {a.location}</span>
                </div>
                <Link to="/emergency-alerts"><Button size="small" danger>{t.common.donateNow}</Button></Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="lf-section">
        <SectionHeader title={t.dashboard.quickActions} description="Navigate the LifeFlow blood management platform." />
        <div className="lf-action-grid">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.to}
              to={action.to}
              className={`lf-action-tile${action.primary ? ' primary' : ''}`}
            >
              <div className="lf-action-tile-icon">{action.icon}</div>
              <span>{action.labelKey ? t.nav[action.labelKey] : action.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="lf-grid-2">
        <div className="lf-card lf-card-hover lf-card-accent teal">
          <SectionHeader title={<><ReadOutlined /> Community Stories</>} />
          <p style={{ color: 'var(--lf-text-muted)', lineHeight: 1.65 }}>
            Real donors and recipients share how blood donation changed lives across our network.
          </p>
          <Link to="/stories"><Button type="link">{t.common.learnMore} →</Button></Link>
        </div>
        <div className="lf-card lf-card-hover lf-card-accent gold">
          <SectionHeader
            title={<><ThunderboltOutlined /> {platform.totalDonors}+ Active Donors</>}
            description="Join drives and help hospitals during critical shortages."
          />
          <Link to="/drives"><Button type="primary" className="lf-btn-primary">{t.nav.drives} →</Button></Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
