import React from 'react';
import { Carousel } from 'antd';
import Store from './Store';
import { PageHero, SectionHeader } from './layout';

const COUPONS = [
  { name: 'Java House', offer: 'KES 500 Voucher', color: '#6F4E37' },
  { name: 'Naivas', offer: 'KES 300 Shopping Voucher', color: '#c0392b' },
  { name: 'Carrefour Kenya', offer: 'KES 400 Voucher', color: '#2980b9' },
  { name: 'Artcaffe', offer: 'KES 600 Meal Voucher', color: '#16a085' },
];

function StorePage() {
  return (
    <div className="lf-page">
      <PageHero
        badge="Rewards"
        title="Donor Rewards Store"
        subtitle="Redeem LifeFlow XP for partner vouchers across Nairobi — Java House, Naivas, Carrefour, and more."
      />
      <section className="lf-section">
        <SectionHeader title="Featured Rewards" description="Earn XP by donating at Kenya Red Cross and KNBTS centres." />
        <Carousel autoplay className="lf-coupon-carousel">
          {COUPONS.map((c) => (
            <div key={c.name}>
              <div className="lf-coupon-slide" style={{ background: `linear-gradient(135deg, ${c.color}, var(--lf-navy))` }}>
                <p className="lf-coupon-brand">{c.name}</p>
                <h3>{c.offer}</h3>
                <p>Redeem with LifeFlow XP</p>
              </div>
            </div>
          ))}
        </Carousel>
        <Store />
      </section>
    </div>
  );
}

export default StorePage;
