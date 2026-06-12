import React, { useState, useEffect } from 'react';
import { Button, Row, Col } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';
import Cookies from 'universal-cookie';
import { getHealthInsights } from '../api/functions';
import { PageHero, SectionHeader, LoadingPage, LoginPrompt } from '../components/layout';

const cookies = new Cookies();

function HealthInsights() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const isLoggedIn = !!cookies.get('Authorization');

  useEffect(() => {
    if (!isLoggedIn) { setLoading(false); return; }
    getHealthInsights().then(setData).catch(console.error).finally(() => setLoading(false));
  }, [isLoggedIn]);

  if (!isLoggedIn && !loading) {
    return <LoginPrompt title="Health Insights" message="Log in to view hemoglobin and blood pressure trends from your donation sessions." />;
  }

  if (loading) return <LoadingPage />;

  const readings = data?.readings || [];
  const maxHb = Math.max(...readings.map((r) => r.hemoglobin), 16);

  const downloadReport = () => {
    const csv = 'date,hemoglobin,systolic,diastolic\n' + readings.map((r) => `${r.date},${r.hemoglobin},${r.systolic},${r.diastolic}`).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'health-insights.csv';
    a.click();
  };

  return (
    <div className="lf-page">
      <PageHero
        badge="Health Data"
        title="Health Insights"
        subtitle="Hemoglobin levels and blood pressure readings from your past donation sessions."
        stats={[
          { value: data?.summary?.latestHemoglobin ?? '—', label: 'Latest Hb (g/dL)' },
          { value: data?.summary?.totalSessions ?? 0, label: 'Sessions Tracked' },
        ]}
      />

      <div className="lf-grid-3" style={{ marginBottom: 24 }}>
        <div className="lf-stat-card"><div className="lf-stat-value">{data?.summary?.latestHemoglobin ?? '—'}</div><div className="lf-stat-label">Latest Hemoglobin (g/dL)</div></div>
        <div className="lf-stat-card"><div className="lf-stat-value" style={{ fontSize: '1.4rem' }}>{data?.summary?.latestBloodPressure ?? '—'}</div><div className="lf-stat-label">Latest Blood Pressure</div></div>
        <div className="lf-stat-card"><div className="lf-stat-value">{data?.summary?.totalSessions ?? 0}</div><div className="lf-stat-label">Sessions Tracked</div></div>
      </div>

      <section className="lf-section">
        <div className="lf-card lf-card-accent">
          <SectionHeader title="Hemoglobin Over Time" />
          <div className="lf-chart-bars">
            {readings.length === 0 ? (
              <p style={{ color: 'var(--lf-text-muted)', textAlign: 'center' }}>No readings yet — complete a donation to track health data.</p>
            ) : readings.map((r, i) => (
              <div className="lf-chart-bar-col" key={i}>
                <div className="lf-chart-bar" style={{ height: `${(r.hemoglobin / maxHb) * 140}px` }} />
                <div className="lf-chart-bar-label">{r.date.slice(5)}</div>
                <div className="lf-chart-bar-value">{r.hemoglobin}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="lf-section">
        <div className="lf-card lf-card-accent teal">
          <SectionHeader title="Blood Pressure Readings" />
          <Row gutter={[16, 16]}>
            {readings.map((r, i) => (
              <Col xs={24} sm={12} md={8} key={i}>
                <div className="lf-reading-card">
                  <div className="lf-reading-date">{r.date}</div>
                  <div className="lf-reading-value">{r.systolic}/{r.diastolic} mmHg</div>
                </div>
              </Col>
            ))}
          </Row>
          <Button icon={<DownloadOutlined />} style={{ marginTop: 16 }} onClick={downloadReport}>Download Report (CSV)</Button>
        </div>
      </section>
    </div>
  );
}

export default HealthInsights;
