import React, { useState, useEffect } from 'react';
import { Button, Table } from 'antd';
import { CalendarOutlined, BellOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { getDonationHistory, getReminders } from '../api/functions';
import { PageHero, SectionHeader, LoadingPage, LoginPrompt, InfoBanner } from '../components/layout';

const cookies = new Cookies();

function DonationHistory() {
  const [data, setData] = useState(null);
  const [reminder, setReminder] = useState(null);
  const [loading, setLoading] = useState(true);
  const isLoggedIn = !!cookies.get('Authorization');

  useEffect(() => {
    if (!isLoggedIn) { setLoading(false); return; }
    Promise.all([getDonationHistory(), getReminders()])
      .then(([hist, rem]) => { setData(hist); setReminder(rem); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [isLoggedIn]);

  if (!isLoggedIn && !loading) {
    return <LoginPrompt title="Donation History" message="Log in to view your personal timeline, eligibility dates, and smart reminders." />;
  }

  if (loading) return <LoadingPage />;

  const stats = data?.stats || {};
  const history = data?.history || [];

  const columns = [
    { title: 'Date', dataIndex: 'date', render: (d) => d ? new Date(d).toLocaleDateString() : '—' },
    { title: 'Center', dataIndex: 'center_name' },
    { title: 'Type', dataIndex: 'donation_type' },
    { title: 'Blood Type', dataIndex: 'bloodType' },
    { title: 'Hemoglobin', dataIndex: 'hemoglobin', render: (v) => v ?? '—' },
    { title: 'Liters', dataIndex: 'liters_donated', render: (v) => `${v || 0.5}L` },
  ];

  return (
    <div className="lf-page">
      <PageHero
        badge="Your Records"
        title="Donation History"
        subtitle="Personal timeline of past donations, next eligible date, and liters contributed."
        stats={[
          { value: stats.totalDonations || 0, label: 'Total Donations' },
          { value: `${stats.litersContributed || 0}L`, label: 'Liters Given' },
          { value: stats.livesSaved || 0, label: 'Lives Saved' },
        ]}
      />

      <div className="lf-grid-4" style={{ marginBottom: 24 }}>
        <div className="lf-stat-card"><div className="lf-stat-value">{stats.totalDonations}</div><div className="lf-stat-label">Total Donations</div></div>
        <div className="lf-stat-card"><div className="lf-stat-value">{stats.litersContributed}L</div><div className="lf-stat-label">Liters Contributed</div></div>
        <div className="lf-stat-card"><div className="lf-stat-value">{stats.livesSaved}</div><div className="lf-stat-label">Lives Potentially Saved</div></div>
        <div className="lf-stat-card">
          <div className="lf-stat-value" style={{ fontSize: '1rem' }}>
            {stats.nextEligibleDate ? new Date(stats.nextEligibleDate).toLocaleDateString() : 'Now'}
          </div>
          <div className="lf-stat-label">Next Eligible</div>
        </div>
      </div>

      {reminder && (
        <InfoBanner tone={reminder.isEligibleNow ? 'success' : 'info'} icon={<BellOutlined />} title="Smart Reminders">
          {reminder.message}{reminder.enabled ? ' Notifications are enabled on your account.' : ' Enable notifications in your profile.'}
          <div style={{ marginTop: 12 }}>
            <Link to="/appointments"><Button size="small" type="primary" className="lf-btn-primary">Schedule</Button></Link>
          </div>
        </InfoBanner>
      )}

      {history.length === 0 ? (
        <div className="lf-cta-strip">
          <p>No completed donations yet. Your scheduled appointments will appear here after donation.</p>
          <Link to="/appointments"><Button type="primary" className="lf-btn-primary" icon={<CalendarOutlined />}>Book Your First Donation</Button></Link>
        </div>
      ) : (
        <>
          <section className="lf-section">
            <SectionHeader title="Timeline" />
            <div className="lf-card">
              {history.map((item) => (
                <div className="lf-timeline-item" key={item.id}>
                  <span className="lf-type-chip" style={{ marginRight: 8 }}>{item.donation_type}</span>
                  <strong>{new Date(item.date).toLocaleDateString()}</strong> at {item.center_name}
                  {item.hemoglobin && <span style={{ color: 'var(--lf-text-muted)' }}> · Hb: {item.hemoglobin} g/dL</span>}
                  {item.blood_pressure_systolic && <span style={{ color: 'var(--lf-text-muted)' }}> · BP: {item.blood_pressure_systolic}/{item.blood_pressure_diastolic}</span>}
                </div>
              ))}
            </div>
          </section>
          <section className="lf-section">
            <SectionHeader title="Detailed Records" />
            <div className="lf-table-wrap">
              <Table dataSource={history} columns={columns} rowKey="id" pagination={false} size="middle" />
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default DonationHistory;
