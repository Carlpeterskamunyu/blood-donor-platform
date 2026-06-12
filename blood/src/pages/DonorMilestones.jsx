import React, { useState, useEffect } from 'react';
import { Button, Modal, message } from 'antd';
import { ShareAltOutlined, TrophyOutlined } from '@ant-design/icons';
import Cookies from 'universal-cookie';
import { getUser } from '../api/functions';
import BrandIcon from '../components/BrandIcon';
import { PageHero, SectionHeader, LoadingPage, LoginPrompt } from '../components/layout';

const cookies = new Cookies();

const MILESTONES = [
  { id: 'first_drop', count: 1, icon: 'brand', title: 'First Drop', desc: 'Completed your first donation' },
  { id: 'hero_five', count: 5, icon: '⭐', title: 'Community Hero', desc: '5 donations — making a habit of saving lives' },
  { id: 'lifesaver_ten', count: 10, icon: '🏆', title: 'Lifesaver', desc: '10 donations — certificate worthy!' },
  { id: 'champion_twentyfive', count: 25, icon: '👑', title: 'Champion Donor', desc: '25 donations — elite status' },
];

function DonorMilestones() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [shareModal, setShareModal] = useState(null);
  const isLoggedIn = !!cookies.get('Authorization');

  useEffect(() => {
    if (!isLoggedIn) { setLoading(false); return; }
    getUser().then(setUser).catch(console.error).finally(() => setLoading(false));
  }, [isLoggedIn]);

  const donationCount = user?.donationCount || user?.times_donated || 0;
  const earnedBadges = user?.badges_list || (user?.badges ? user.badges.split(',').filter(Boolean) : []);
  const isEarned = (m) => donationCount >= m.count || earnedBadges.includes(m.id);

  const shareAchievement = (m) => {
    const text = `I earned the "${m.title}" badge on LifeFlow after ${m.count} blood donations! #LifeFlow #BloodDonor`;
    if (navigator.share) navigator.share({ title: m.title, text });
    else { navigator.clipboard.writeText(text); message.success('Copied to clipboard!'); }
  };

  if (!isLoggedIn && !loading) {
    return <LoginPrompt title="Track Your Milestones" message="Log in to earn badges, certificates, and share your achievements." />;
  }

  return (
    <div className="lf-page">
      <PageHero
        badge="Achievements"
        title="Donor Milestones"
        subtitle="Badges and certificates for your donation journey — share to inspire others."
        stats={user ? [
          { value: donationCount, label: 'Total Donations' },
          { value: MILESTONES.filter(isEarned).length, label: 'Badges Earned' },
          { value: `${Math.min(100, Math.round((donationCount / 25) * 100))}%`, label: 'To Champion' },
        ] : undefined}
      />

      {loading ? <LoadingPage /> : (
        <section className="lf-section">
          <SectionHeader title="Your Badges" description="Unlock achievements as you reach donation milestones." />
          <div className="lf-grid-4">
            {MILESTONES.map((m) => {
              const earned = isEarned(m);
              return (
                <div key={m.id} className={`lf-stat-card lf-milestone-card ${earned ? 'lf-badge-earned' : 'lf-badge-locked'}`}>
                  <div className="lf-badge-icon">
                    {m.icon === 'brand' ? <BrandIcon size={48} /> : m.icon}
                  </div>
                  <h3 style={{ margin: '0 0 8px', color: 'var(--lf-navy)' }}>{m.title}</h3>
                  <p style={{ color: 'var(--lf-text-muted)', fontSize: '0.85rem', marginBottom: 12 }}>{m.desc}</p>
                  <p style={{ fontWeight: 700, color: earned ? 'var(--lf-teal)' : 'var(--lf-text-muted)' }}>
                    {earned ? '✓ Earned' : `${donationCount}/${m.count}`}
                  </p>
                  {earned && (
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12, flexWrap: 'wrap' }}>
                      <Button size="small" icon={<ShareAltOutlined />} onClick={() => shareAchievement(m)}>Share</Button>
                      <Button size="small" type="link" onClick={() => setShareModal(m)}>Certificate</Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="lf-cta-strip">
        <p><TrophyOutlined style={{ marginRight: 8, color: 'var(--lf-gold)' }} />Every donation counts toward your next milestone.</p>
      </div>

      <Modal
        title="Certificate of Achievement"
        visible={!!shareModal}
        onCancel={() => setShareModal(null)}
        footer={[
          <Button key="share" type="primary" className="lf-btn-primary" onClick={() => shareAchievement(shareModal)}>Share</Button>,
          <Button key="print" onClick={() => window.print()}>Print</Button>,
        ]}
      >
        {shareModal && (
          <div className="lf-certificate">
            <p className="lf-certificate-label">LifeFlow Certificate of Achievement</p>
            <div style={{ fontSize: '3rem', margin: '16px 0' }}>
              {shareModal.icon === 'brand' ? <BrandIcon size={64} /> : shareModal.icon}
            </div>
            <h2>{shareModal.title}</h2>
            <p>Awarded to <strong>{user?.username || 'Donor'}</strong></p>
            <p>For completing {shareModal.count} life-saving blood donation{shareModal.count > 1 ? 's' : ''}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default DonorMilestones;
