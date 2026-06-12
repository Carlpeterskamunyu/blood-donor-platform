import React, { useState, useEffect } from 'react';
import { Button, Tag, message } from 'antd';
import { PlusOutlined, TeamOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { getDonationDrives, signupDrive } from '../api/functions';
import { PageHero, SectionHeader, LoadingPage, InfoBanner } from '../components/layout';

const cookies = new Cookies();

function DonationDrives() {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDonationDrives().then(setDrives).catch(console.error).finally(() => setLoading(false));
  }, []);

  const handleSignup = async (id) => {
    if (!cookies.get('Authorization')) {
      message.warning('Please log in to sign up for a drive.');
      return;
    }
    try {
      const updated = await signupDrive(id);
      setDrives((prev) => prev.map((d) => (d.id === id ? updated : d)));
      message.success('Signed up successfully!');
    } catch {
      message.error('Could not sign up. You may already be registered.');
    }
  };

  if (loading) return <LoadingPage />;

  return (
    <div className="lf-page">
      <PageHero
        badge="Community"
        title="Donation Drives"
        subtitle="Organizations host drives with sign-up pages, goals, and real-time progress tracking."
        stats={[
          { value: drives.length, label: 'Active Drives' },
          { value: drives.reduce((s, d) => s + (d.current_signups || 0), 0), label: 'Total Signups' },
        ]}
        actions={
          <Link to="/contact">
            <Button size="large" icon={<PlusOutlined />} style={{ background: 'white', color: 'var(--lf-crimson)', border: 'none', fontWeight: 700 }}>
              Host a Drive
            </Button>
          </Link>
        }
      />

      <InfoBanner tone="info" icon={<TeamOutlined />} title="Join a community drive">
        Sign up to count toward the organization's goal. Every signup helps motivate more donors!
      </InfoBanner>

      <section className="lf-section">
        <SectionHeader title="Upcoming Drives" description="Select a drive near you and register your commitment." />
        <div className="lf-grid-2">
          {drives.map((drive) => (
            <div className="lf-drive-card" key={drive.id}>
              <p className="lf-drive-org">{drive.organization}</p>
              <h3 style={{ margin: '0 0 12px', color: 'var(--lf-navy)' }}>{drive.title}</h3>
              <p style={{ color: 'var(--lf-text-muted)', margin: '0 0 4px' }}>{drive.location}</p>
              <p style={{ color: 'var(--lf-text-muted)', fontSize: '0.9rem' }}>{drive.start_date} — {drive.end_date}</p>
              <p style={{ lineHeight: 1.6, margin: '12px 0' }}>{drive.description}</p>
              <div style={{ margin: '12px 0' }}>
                {drive.blood_types_needed.split(',').map((bt) => (
                  <Tag color="red" key={bt.trim()}>{bt.trim()}</Tag>
                ))}
              </div>
              <p><strong>{drive.current_signups} / {drive.goal}</strong> donors signed up</p>
              <div className="lf-progress-bar">
                <div className="lf-progress-fill" style={{ width: `${drive.progress_percent}%` }} />
              </div>
              <p style={{ textAlign: 'right', color: 'var(--lf-text-muted)', fontSize: '0.85rem', marginBottom: 16 }}>
                {drive.progress_percent}% complete
              </p>
              <Button block type="primary" className="lf-btn-primary" onClick={() => handleSignup(drive.id)}>Sign Up</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default DonationDrives;
