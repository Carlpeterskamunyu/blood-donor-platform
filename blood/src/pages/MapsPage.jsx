import React, { useState, useEffect } from 'react';
import { Select, Tag } from 'antd';
import { getDonorPins, getBloodCenters } from '../api/functions';
import MapView from '../components/MapView';
import { PageHero, LoadingPage, InfoBanner } from '../components/layout';

function MapsPage() {
  const [pins, setPins] = useState([]);
  const [centers, setCenters] = useState([]);
  const [bloodFilter, setBloodFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBloodCenters().then(setCenters).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    getDonorPins(bloodFilter).then(setPins).catch(console.error).finally(() => setLoading(false));
  }, [bloodFilter]);

  const markers = [
    ...pins.map((p) => ({
      type: 'pin', lat: p.latitude, lng: p.longitude,
      blood_type: p.blood_type, description: 'Anonymous available donor',
    })),
    ...centers.map((c) => ({
      lat: c.latitude, lng: c.longitude, label: c.name, description: c.address,
    })),
  ];

  return (
    <div className="lf-page">
      <PageHero
        badge="Emergency Map"
        title="Nearby Donors Map"
        subtitle="Anonymous map of available donors across Nairobi by blood type — for emergency coordination with Kenya Red Cross."
        stats={[
          { value: pins.length, label: 'Available Donors' },
          { value: centers.length, label: 'Blood Centers' },
        ]}
      />

      <InfoBanner tone="info" title="Privacy protected" icon="🔒">
        Donor locations are anonymized and approximate. Only availability by blood type is shown — never personal identity.
      </InfoBanner>

      <div className="lf-platform-shell" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <span style={{ fontWeight: 600, color: 'var(--lf-navy)' }}>Filter by blood type:</span>
        <Select
          allowClear
          placeholder="All types"
          style={{ width: 160 }}
          onChange={(v) => setBloodFilter(v || '')}
          options={['O+','O-','A+','A-','B+','B-','AB+','AB-'].map((b) => ({ value: b, label: b }))}
        />
        <Tag color="red">{pins.length} donors available</Tag>
      </div>

      <section className="lf-section">
        {loading ? <LoadingPage /> : <MapView markers={markers} zoom={12} />}
      </section>
    </div>
  );
}

export default MapsPage;
