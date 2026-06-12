import React, { useState, useEffect } from 'react';
import { Button, Select } from 'antd';
import { Link } from 'react-router-dom';
import BrandIcon from '../components/BrandIcon';
import { getEmergencyAlerts } from '../api/functions';
import { PageHero, SectionHeader, LoadingPage, InfoBanner } from '../components/layout';

function EmergencyAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getEmergencyAlerts(filter).then(setAlerts).catch(console.error).finally(() => setLoading(false));
  }, [filter]);

  const criticalCount = alerts.filter((a) => a.urgency === 'critical').length;

  return (
    <div className="lf-page">
      <PageHero
        badge="Critical"
        title="Urgent Blood Requests"
        subtitle="Hospitals across Nairobi post critical shortage alerts — KNH, Gertrude's, M.P. Shah, and more."
        stats={[
          { value: alerts.length, label: 'Active Alerts' },
          { value: criticalCount, label: 'Critical' },
        ]}
      />

      <InfoBanner tone="warning" title="Push notifications enabled" icon="🔔">
        Enable notifications in your profile to get alerted when your blood type is urgently needed near you.
      </InfoBanner>

      <div className="lf-platform-shell" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 600, color: 'var(--lf-navy)' }}>Filter by blood type:</span>
        <Select
          placeholder="All types"
          allowClear
          style={{ width: 200 }}
          onChange={(v) => setFilter(v || '')}
          options={['O+','O-','A+','A-','B+','B-','AB+','AB-'].map((b) => ({ value: b, label: b }))}
        />
      </div>

      {loading ? <LoadingPage /> : (
        <section className="lf-section">
          <SectionHeader title="Active Requests" description="Respond quickly — every hour counts during shortages." />
          <div className="lf-grid-2">
            {alerts.map((alert) => (
              <div
                className="lf-drive-card"
                key={alert.id}
                style={{ borderLeftColor: alert.urgency === 'critical' ? 'var(--lf-crimson)' : 'var(--lf-gold)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span className="lf-type-chip" style={{ fontSize: '1.1rem', minWidth: 56 }}>{alert.blood_type}</span>
                  <span className={alert.urgency === 'critical' ? 'lf-urgency-critical' : 'lf-urgency-high'}>
                    {alert.urgency}
                  </span>
                </div>
                <h3 style={{ margin: '0 0 8px' }}>{alert.hospital_name}</h3>
                <p style={{ color: 'var(--lf-text-muted)', margin: '0 0 8px' }}>{alert.location}</p>
                <p style={{ margin: '0 0 16px' }}>
                  <BrandIcon size={18} /> <strong>{alert.units_needed}</strong> units needed
                </p>
                <Link to="/appointments">
                  <Button type="primary" danger block size="large" className="lf-btn-primary">Respond — Schedule Donation</Button>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="lf-card lf-card-accent">
        <SectionHeader title="How to Help" />
        <ol style={{ lineHeight: 2.2, color: 'var(--lf-navy-soft)', paddingLeft: 20, margin: 0 }}>
          <li>Check if your blood type is listed above</li>
          <li>Run the <Link to="/eligibility-checker">Eligibility Checker</Link></li>
          <li>Schedule at the nearest <Link to="/blood-banks">blood bank</Link></li>
          <li>Your donation could reach patients within hours</li>
        </ol>
      </div>
    </div>
  );
}

export default EmergencyAlerts;
