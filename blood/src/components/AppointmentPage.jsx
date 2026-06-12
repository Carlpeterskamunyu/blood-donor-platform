import React, { useState } from 'react';
import TimeRelatedForm from './AppointmentCreation';
import AppointmentTable from './AppointmentTable.jsx';
import { PageHero, SectionHeader } from './layout';

function AppointmentPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="lf-page">
      <PageHero
        badge="Scheduling"
        title="Book a Donation"
        subtitle="Schedule your appointment at a LifeFlow partner blood centre. Appointments are saved to your account in the database."
      />
      <section className="lf-section">
        <div className="lf-platform-shell">
          <SectionHeader title="New Appointment" description="Select a centre, date, and time — data is stored when you submit." />
          <TimeRelatedForm onBooked={() => setRefreshKey((k) => k + 1)} />
        </div>
      </section>
      <section className="lf-section">
        <SectionHeader title="Your Appointments" description="Loaded from the LifeFlow database for your logged-in account." />
        <div className="lf-table-wrap">
          <AppointmentTable refreshKey={refreshKey} />
        </div>
      </section>
    </div>
  );
}

export default AppointmentPage;
