import React, { useState, useEffect } from 'react';
import { Button, Row, Col } from 'antd';
import { DownloadOutlined, PrinterOutlined, IdcardOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import Cookies from 'universal-cookie';
import { getUser } from '../api/functions';
import BrandIcon from '../components/BrandIcon';
import { PageHero, SectionHeader, LoadingPage, LoginPrompt } from '../components/layout';
import { printDonorCard, downloadDonorCardPng } from '../utils/donorCardExport';
import '../css/DonorCard.css';

const cookies = new Cookies();

function DonorCardFace({ info }) {
  return (
    <div className="lf-donor-card-preview" id="donor-card-print">
      <div className="lf-donor-card-preview-glow" aria-hidden />
      <div className="lf-donor-card-preview-top">
        <div>
          <p className="lf-donor-card-id">LIFEFLOW DONOR NETWORK · KENYA</p>
          <h2>{info.name}</h2>
        </div>
        <BrandIcon size={44} className="lf-donor-card-preview-icon" alt="" />
      </div>
      <div className="lf-donor-card-preview-type">
        <p className="lf-donor-card-blood-type">{info.bloodType}</p>
        <p className="lf-donor-card-blood-label">Blood Type</p>
      </div>
      <div className="lf-donor-card-preview-details">
        <p><strong>Donor ID:</strong> {info.donorId}</p>
        <p><strong>Emergency:</strong> {info.emergencyContact}</p>
        <p><strong>Donations:</strong> {info.totalDonations}</p>
      </div>
      <p className="lf-donor-card-preview-footer">Member since {info.joinDate}</p>
    </div>
  );
}

function DonorCard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const isLoggedIn = !!cookies.get('Authorization');

  useEffect(() => {
    if (!isLoggedIn) { setLoading(false); return; }
    getUser().then(setUser).catch(console.error).finally(() => setLoading(false));
  }, [isLoggedIn]);

  if (!isLoggedIn && !loading) {
    return <LoginPrompt title="Digital Donor Card" message="Log in to view your wallet-ready donor card with blood type, donor ID, and emergency contact." />;
  }

  if (loading) return <LoadingPage />;

  const info = {
    name: user?.username || 'Donor',
    bloodType: user?.blood_type || 'O+',
    donorId: user?.donor_id || 'BD-PENDING',
    joinDate: user?.joinDate ? new Date(user.joinDate).getFullYear() : new Date().getFullYear(),
    emergencyContact: user?.emergency_contact || 'Not set',
    totalDonations: user?.donationCount || 0,
  };

  return (
    <div className="lf-page lf-donor-card-page">
      <PageHero
        badge="Digital ID"
        title="Digital Donor Card"
        subtitle="Downloadable wallet-ready card with blood type, donor ID, and emergency contact."
      />

      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <DonorCardFace info={info} />
          <p className="lf-donor-card-hint">Print opens a wallet-sized card (105 × 66 mm) — not a full webpage.</p>
        </Col>
        <Col xs={24} md={12}>
          <div className="lf-card lf-card-accent lf-no-print">
            <SectionHeader title={<><IdcardOutlined /> Card Actions</>} />
            <Button block size="large" icon={<DownloadOutlined />} onClick={() => downloadDonorCardPng(info)} style={{ marginBottom: 10 }}>
              Download Card (PNG)
            </Button>
            <Button block size="large" icon={<PrinterOutlined />} onClick={() => printDonorCard(info)} style={{ marginBottom: 10 }}>
              Print Card
            </Button>
            <Button block size="large" onClick={() => alert('Wallet integration requires mobile app — use Download or Print for now.')} style={{ marginBottom: 10 }}>
              Add to Wallet
            </Button>
          </div>
          <div className="lf-card lf-no-print">
            <ul style={{ lineHeight: 2, paddingLeft: 20, color: 'var(--lf-navy-soft)' }}>
              <li>Valid at all LifeFlow partner centres in Kenya</li>
              <li>Print at actual card size or save as PDF</li>
              <li>Shows blood type and donation history</li>
              <li>Includes emergency contact</li>
            </ul>
            <Link to="/profile"><Button type="link">Update profile info →</Button></Link>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default DonorCard;
