import React from 'react';
import Leaderboard from './Leaderboard';
import { PageHero, SectionHeader } from './layout';

function LeaderboardPage() {
  return (
    <div className="lf-page">
      <PageHero
        badge="Community"
        title="Donor Leaderboard"
        subtitle="Top donors ranked by donations and experience — compete to save the most lives."
      />
      <section className="lf-section">
        <SectionHeader title="Top Donors" description="Updated in real time as donations are completed." />
        <div className="lf-table-wrap">
          <Leaderboard />
        </div>
      </section>
    </div>
  );
}

export default LeaderboardPage;
