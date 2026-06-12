import React, { useState, useEffect } from 'react';
import { Button, Tag, Input, Row, Col } from 'antd';
import { SearchOutlined, PhoneOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { getBloodCenters } from '../api/functions';
import MapView from '../components/MapView';
import { PageHero, SectionHeader, LoadingPage } from '../components/layout';

function BloodBankFinder() {
  const [centers, setCenters] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBloodCenters().then(setCenters).catch(console.error).finally(() => setLoading(false));
  }, []);

  const search = async () => {
    setLoading(true);
    try { setCenters(await getBloodCenters(query)); }
    finally { setLoading(false); }
  };

  const markers = centers.map((c) => ({
    lat: c.latitude, lng: c.longitude, label: c.name,
    description: `${c.address} · Wait: ~${c.wait_time_minutes} min`,
  }));

  const stockColor = (level) => (level <= 10 ? 'red' : level <= 20 ? 'orange' : 'green');

  return (
    <div className="lf-page">
      <PageHero
        badge="Locator"
        title="Blood Bank Finder"
        subtitle="Map of Kenya Red Cross, KNBTS, and partner blood centres in Nairobi with stock levels and wait times."
        stats={[{ value: centers.length, label: 'Centers Listed' }]}
      />

      <div className="lf-platform-shell" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Input
          placeholder="Search by name or address..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onPressEnter={search}
          prefix={<SearchOutlined />}
          style={{ maxWidth: 400, flex: 1 }}
          size="large"
        />
        <Button type="primary" className="lf-btn-primary" size="large" onClick={search}>Search</Button>
      </div>

      <section className="lf-section">
        <MapView markers={markers} />
      </section>

      {loading ? <LoadingPage /> : (
        <section className="lf-section">
          <SectionHeader title="Blood Centers" description="Real-time stock levels and estimated wait times." />
          {centers.map((c) => (
            <div className="lf-bank-card" key={c.id}>
              <Row gutter={16} align="middle">
                <Col xs={24} md={14}>
                  <h3 style={{ margin: '0 0 8px', color: 'var(--lf-navy)' }}>{c.name}</h3>
                  <p style={{ margin: 0, color: 'var(--lf-text-muted)' }}>{c.address}</p>
                  <p style={{ margin: '8px 0 0', color: 'var(--lf-text-muted)', fontSize: '0.9rem' }}>
                    <PhoneOutlined /> {c.phone || 'N/A'} · <ClockCircleOutlined /> {c.hours}
                  </p>
                  <p style={{ margin: '8px 0 0' }}>Est. wait: <strong>{c.wait_time_minutes} min</strong></p>
                </Col>
                <Col xs={24} md={10}>
                  <p style={{ fontWeight: 600, marginBottom: 8, color: 'var(--lf-navy)' }}>Stock Levels</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {Object.entries(c.stock_levels || {}).map(([type, level]) => (
                      <Tag key={type} color={stockColor(level)}>{type}: {level} units</Tag>
                    ))}
                  </div>
                  <Link to="/appointments" style={{ marginTop: 12, display: 'inline-block' }}>
                    <Button type="primary" className="lf-btn-primary" size="small">Book Appointment</Button>
                  </Link>
                </Col>
              </Row>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default BloodBankFinder;
