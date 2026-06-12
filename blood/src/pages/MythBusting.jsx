import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, RightOutlined } from '@ant-design/icons';
import { PageHero, SectionHeader, InfoBanner } from '../components/layout';
import '../css/MythBusting.css';

const MYTHS = [
  { myth: "I can't donate if I have tattoos", truth: 'You CAN donate in Kenya! KNBTS and Kenya Red Cross require a 6-month wait after tattoos or piercings from licensed facilities.' },
  { myth: 'Donation reduces my strength and energy', truth: 'Most donors feel normal within 24 hours. Your body produces new red blood cells within a few weeks. Drink plenty of fluids and eat iron-rich foods.' },
  { myth: "I'll get AIDS or other diseases from donating", truth: "Absolutely not. Blood banks use sterile needles and equipment for each donor. It's impossible to get an infection from donating blood." },
  { myth: "I'm too old to donate blood", truth: 'Age is not a barrier! Many donors aged 65+ donate successfully. As long as you meet health requirements and are in good health, you can donate.' },
  { myth: 'Donating blood hurts a lot', truth: 'Most people report minimal discomfort — just a small pinch when the needle is inserted. The process itself is painless.' },
  { myth: "I can't donate if I'm on medication", truth: 'Most medications don\'t prevent donation! Blood banks assess each medication individually. Many common medications like blood pressure meds are compatible.' },
  { myth: 'Donation takes hours', truth: 'The actual collection takes 8-10 minutes! Check-in and screening take longer, but total visit is usually 30-45 minutes.' },
  { myth: 'Men and women have different donation limits', truth: 'Both men and women can donate the same amount (about 450ml per donation in Kenya). Requirements are based on weight (minimum 50 kg), not gender.' },
  { myth: "I'm too young to donate", truth: 'In Kenya you can donate from age 16 with parental consent, or 17+ independently. Teen donors are welcomed at Kenya Red Cross and KNBTS centres!' },
  { myth: 'Donating blood causes weight gain', truth: "Donation doesn't cause weight gain. Your body replaces the blood quickly." },
  { myth: "I can't donate if I have a cold", truth: "A simple cold doesn't disqualify you. Most minor illnesses won't prevent donation. Wait until you're symptom-free." },
  { myth: 'Donors are used as test subjects', truth: 'False! Donations go straight to patients in need. Blood banks follow strict regulations and ethical guidelines.' },
];

const FACTS = [
  { value: '8-10', label: 'Minutes for collection' },
  { value: '450ml', label: 'Standard donation (Kenya)' },
  { value: '90', label: 'Days between donations' },
  { value: '3', label: 'Lives saved per donation' },
];

function MythCard({ item, index, isOpen, onToggle }) {
  return (
    <article
      id={`myth-card-${index}`}
      className={`lf-myth-card${isOpen ? ' is-open is-busted' : ''}`}
      style={{ '--lf-myth-delay': `${index * 0.06}s` }}
    >
      {isOpen && (
        <span className="lf-myth-sparkles" aria-hidden>
          <i /><i /><i />
        </span>
      )}
      <button type="button" className="lf-myth-card-header" onClick={onToggle} aria-expanded={isOpen}>
        <span className="lf-myth-card-chevron" aria-hidden>
          <RightOutlined />
        </span>
        <span className={`lf-myth-card-badge myth${isOpen ? ' is-hidden' : ''}`} aria-hidden>
          <CloseCircleOutlined />
        </span>
        <span className={`lf-myth-card-badge fact${isOpen ? ' is-visible' : ''}`} aria-hidden>
          <CheckCircleOutlined />
        </span>
        <span className="lf-myth-card-title">
          <span className="lf-myth-card-title-text">{item.myth}</span>
        </span>
        <span className="lf-myth-verified">{isOpen ? 'MYTH BUSTED' : 'VERIFIED'}</span>
      </button>

      <div className="lf-myth-truth-wrap">
        <div className="lf-myth-truth-inner">
          <div className="lf-myth-truth">
            <p className="lf-myth-truth-label">
              <CheckCircleOutlined /> The Facts
            </p>
            <p className="lf-myth-truth-text">{item.truth}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

function MythBusting() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => {
    setOpenIndex((prev) => {
      const next = prev === idx ? null : idx;
      if (next !== null) {
        requestAnimationFrame(() => {
          document.getElementById(`myth-card-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      return next;
    });
  };

  return (
    <div className="lf-page lf-myth-page">
      <PageHero
        badge="Education"
        title="Blood Donation Myths Busted"
        subtitle="Common misconceptions answered with facts from medical institutions and blood banks."
      />

      <InfoBanner tone="info" title="Ready to donate?" icon="💡">
        Clear up common misconceptions and join millions of life-saving donors on LifeFlow.
      </InfoBanner>

      <section className="lf-section">
        <SectionHeader title="Myth vs. Fact" description="Tap each myth to reveal the evidence-based truth." />
        <div className="lf-myth-grid">
          {MYTHS.map((item, idx) => (
            <MythCard
              key={item.myth}
              item={item}
              index={idx}
              isOpen={openIndex === idx}
              onToggle={() => toggle(idx)}
            />
          ))}
        </div>
      </section>

      <section className="lf-section">
        <SectionHeader title="Quick Facts About Blood Donation" />
        <div className="lf-fact-grid lf-fact-grid-animated">
          {FACTS.map((f, idx) => (
            <div className="lf-fact-tile" key={f.label} style={{ '--lf-fact-delay': `${idx * 0.1}s` }}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="lf-cta-strip">
        <p>Think you&apos;re eligible? Take our quick checker and book your appointment.</p>
        <Link to="/eligibility-checker"><Button type="primary" size="large" className="lf-btn-primary">Check Eligibility</Button></Link>
      </div>
    </div>
  );
}

export default MythBusting;
