import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import { TrophyOutlined, IdcardOutlined } from '@ant-design/icons';
import { getUser } from '../api/functions';
import AppointmentsUser from './AppointmentsUser';
import BrandIcon from './BrandIcon';
import badges from '../assets/Digital-Badges.png';
import { PageHero, SectionHeader, LoadingPage } from './layout';

export default function Profile() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUser()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingPage />;

  return (
    <div className="lf-page">
      <PageHero
        badge="Account"
        title={`Hello, ${data.username || 'Donor'}!`}
        subtitle="Manage your LifeFlow profile, badges, and upcoming appointments."
        stats={[
          { value: data.times_donated || 0, label: 'Donations' },
          { value: data.experience || 0, label: 'Experience XP' },
          { value: data.blood_type || '—', label: 'Blood Type' },
        ]}
        actions={
          <>
            <Link to="/donor-card"><Button size="large" icon={<IdcardOutlined />} style={{ background: 'white', color: 'var(--lf-crimson)', border: 'none', fontWeight: 700, marginRight: 8 }}>Donor Card</Button></Link>
            <Link to="/milestones"><Button size="large" icon={<TrophyOutlined />} style={{ background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)' }}>Milestones</Button></Link>
          </>
        }
      />

      <div className="lf-profile-grid">
        <div className="lf-card lf-card-accent">
          <SectionHeader title="Badges" />
          <img src={badges} alt="Digital badges" style={{ width: '100%', objectFit: 'contain', borderRadius: 8 }} />
        </div>

        <div className="lf-card lf-card-accent teal">
          <SectionHeader title="Blood Information" />
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <BrandIcon size={72} />
          </div>
          <div className="lf-profile-stat-row"><span>Times Donated</span><strong>{data.times_donated ?? 0}</strong></div>
          <div className="lf-profile-stat-row">
            <span>Time Since Last</span>
            <strong>{data.time_since_last || 'N/A'}</strong>
          </div>
          <div className="lf-profile-stat-row"><span>Experience</span><strong>{data.experience ?? 0} XP</strong></div>
          <div className="lf-profile-stat-row"><span>Blood Type</span><strong>{data.blood_type || '—'}</strong></div>
        </div>

        <div className="lf-card lf-card-accent gold">
          <SectionHeader title="Account Information" />
          <div className="lf-profile-stat-row"><span>Username</span><strong>{data.username}</strong></div>
          <div className="lf-profile-stat-row"><span>Email</span><strong>{data.email}</strong></div>
          <div className="lf-profile-stat-row"><span>Donor ID</span><strong>{data.donor_id || 'Pending'}</strong></div>
        </div>
      </div>

      <section className="lf-section">
        <SectionHeader title="Your Appointments" description="Upcoming and past donation appointments." />
        <div className="lf-platform-shell">
          <AppointmentsUser />
        </div>
      </section>
    </div>
  );
}
