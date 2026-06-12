import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import {
  HeartOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  FormOutlined,
  ExperimentOutlined,
  DropboxOutlined,
  CoffeeOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import { PageHero, SectionHeader, InfoBanner } from '../components/layout';
import '../css/DonationProcess.css';

const STEPS = [
  {
    title: 'Registration',
    description: 'Check in and provide personal information',
    duration: '5–10 min',
    icon: FormOutlined,
    details: ['Photo ID required', 'Verify donation history', 'Discuss any concerns'],
  },
  {
    title: 'Health Screening',
    description: 'Medical review and vital checks',
    duration: '10–15 min',
    icon: ExperimentOutlined,
    details: ['Blood pressure & temperature check', 'Pulse measurement', 'Answer health questions', 'Hemoglobin test (finger prick)'],
  },
  {
    title: 'Donation',
    description: 'The actual blood collection',
    duration: '8–10 min',
    icon: DropboxOutlined,
    details: ['Lie on comfortable recliners', 'Nurse inserts needle in arm', 'Donate ~450 ml (KNBTS standard)', 'Blood flows into sterile bag'],
  },
  {
    title: 'Recovery',
    description: 'Rest and refreshments',
    duration: '10–15 min',
    icon: CoffeeOutlined,
    details: ['Rest for 5–15 minutes', 'Drink juice or water', 'Eat light snacks', 'Take your time before leaving'],
  },
];

const RECOVERY = [
  { time: '24 hours', event: 'Body replaces lost blood volume' },
  { time: '3–4 days', event: 'Red blood cells start regenerating' },
  { time: '2–3 weeks', event: 'Hemoglobin levels return to normal' },
  { time: '3 months', event: 'Eligible to donate again (Kenya/KNBTS)' },
];

const DOS = [
  "Get a good night's sleep (7–8 hours)",
  'Eat a healthy meal 2–3 hours before donation',
  'Drink plenty of water before arriving',
  'Wear loose, comfortable clothing',
  'Bring a valid ID and proof of address',
];

const DONTS = [
  'Give blood on an empty stomach',
  "Donate if you're sick or feeling unwell",
  'Drink alcohol 24 hours before donation',
  'Engage in strenuous exercise on donation day',
];

const SUPPLY_CHAIN = [
  { title: 'Testing', time: '24–48 hrs', detail: 'Screened for infections, blood type, and markers' },
  { title: 'Processing', time: 'Same day', detail: 'Separated into red cells, plasma, and platelets' },
  { title: 'Storage', time: 'Until needed', detail: 'Kept at specific temperatures for safety' },
  { title: 'Distribution', time: 'Ongoing', detail: 'Shipped to hospitals across Kenya' },
  { title: 'Patient care', time: 'Lives saved', detail: 'Surgery, trauma, cancer treatment, and more' },
];

const CARE = [
  'Rest 5–15 minutes after donation',
  'Drink fluids for 24–48 hours',
  'Eat iron-rich foods',
  'Avoid strenuous activities for 24 hours',
];

function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function RevealSection({ children, className = '' }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`lf-process-reveal${visible ? ' is-visible' : ''} ${className}`.trim()}>
      {children}
    </div>
  );
}

function JourneyRail({ activeStep, onSelect }) {
  return (
    <div className="lf-process-journey">
      <div className="lf-process-journey-track" aria-hidden>
        <div
          className="lf-process-journey-fill"
          style={{ width: `${(activeStep / (STEPS.length - 1)) * 100}%` }}
        />
      </div>
      <div className="lf-process-journey-steps">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isActive = idx === activeStep;
          const isDone = idx < activeStep;

          return (
            <button
              key={step.title}
              type="button"
              className={`lf-process-journey-step${isActive ? ' is-active' : ''}${isDone ? ' is-done' : ''}`}
              style={{ '--lf-journey-delay': `${idx * 0.08}s` }}
              onClick={() => onSelect(idx)}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="lf-process-journey-dot">
                <Icon />
              </span>
              <span className="lf-process-journey-label">{step.title}</span>
              <span className="lf-process-journey-time">{step.duration}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProcessStepCard({ step, index, isActive, onSelect }) {
  const Icon = step.icon;
  const [ref, visible] = useReveal(0.2);

  return (
    <article
      ref={ref}
      id={`process-step-${index}`}
      className={`lf-process-step lf-process-step-animated${visible ? ' is-visible' : ''}${isActive ? ' is-active' : ''}`}
      style={{ '--lf-process-delay': `${index * 0.1}s` }}
      onMouseEnter={() => onSelect(index)}
      onFocus={() => onSelect(index)}
      tabIndex={0}
    >
      <span className="lf-process-step-num">{index + 1}</span>
      <span className="lf-process-step-icon" aria-hidden><Icon /></span>
      <h3>{step.title}</h3>
      <span className="duration">{step.duration}</span>
      <p className="lf-process-step-desc">{step.description}</p>
      <ul className="lf-process-detail-list">
        {step.details.map((detail, i) => (
          <li key={detail} style={{ '--lf-detail-delay': `${0.15 + i * 0.06}s` }}>
            <CheckCircleOutlined aria-hidden />
            {detail}
          </li>
        ))}
      </ul>
    </article>
  );
}

function DonationProcess() {
  const [activeStep, setActiveStep] = useState(0);

  const selectStep = (idx) => {
    setActiveStep(idx);
    document.getElementById(`process-step-${idx}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <div className="lf-page lf-process-page">
      <PageHero
        badge="Walkthrough"
        title="Blood Donation Process"
        subtitle="Step-by-step guide for donating at Kenya Red Cross, KNBTS, and partner hospitals in Nairobi."
      />

      <InfoBanner tone="info" title="Total visit: 30–45 minutes" icon="⏱">
        Most of that time is screening and recovery — the actual collection takes only 8–10 minutes.
      </InfoBanner>

      <RevealSection className="lf-section">
        <div className="lf-platform-shell lf-process-journey-shell">
          <SectionHeader
            title="Your donation journey"
            description="Tap a step to highlight it — follow the path from check-in to recovery."
          />
          <JourneyRail activeStep={activeStep} onSelect={selectStep} />
        </div>
      </RevealSection>

      <section className="lf-section">
        <SectionHeader title="What happens at each step" />
        <div className="lf-process-steps">
          {STEPS.map((step, idx) => (
            <ProcessStepCard
              key={step.title}
              step={step}
              index={idx}
              isActive={activeStep === idx}
              onSelect={setActiveStep}
            />
          ))}
        </div>
      </section>

      <RevealSection>
        <div className="lf-grid-2 lf-process-prep-grid">
          <div className="lf-card lf-card-accent teal lf-process-prep-card">
            <SectionHeader title="Before you donate" />
            <p className="lf-process-prep-heading do">Do&apos;s</p>
            <ul className="lf-process-prep-list do">
              {DOS.map((item, idx) => (
                <li key={item} style={{ '--lf-prep-delay': `${idx * 0.07}s` }}>
                  <CheckCircleOutlined aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="lf-process-prep-heading dont">Don&apos;ts</p>
            <ul className="lf-process-prep-list dont">
              {DONTS.map((item, idx) => (
                <li key={item} style={{ '--lf-prep-delay': `${0.28 + idx * 0.07}s` }}>
                  <CloseCircleOutlined aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lf-card lf-card-accent lf-process-after-card">
            <SectionHeader title="After you donate" />
            <div className="lf-process-recovery">
              {RECOVERY.map((item, idx) => (
                <div
                  key={item.time}
                  className="lf-process-recovery-item"
                  style={{ '--lf-recovery-delay': `${idx * 0.1}s` }}
                >
                  <span className="lf-process-recovery-dot" aria-hidden />
                  <div>
                    <strong>{item.time}</strong>
                    <p>{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="lf-process-care-box">
              <p className="lf-process-care-title">Care instructions</p>
              <ul className="lf-process-care-list">
                {CARE.map((item, idx) => (
                  <li key={item} style={{ '--lf-care-delay': `${idx * 0.06}s` }}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RevealSection>

      <RevealSection className="lf-section">
        <div className="lf-card lf-card-accent purple lf-process-supply-card">
          <SectionHeader
            title="What happens to your blood"
            description="From collection to patient care — the LifeFlow supply chain."
          />
          <div className="lf-process-supply-chain">
            {SUPPLY_CHAIN.map((item, idx) => (
              <div
                key={item.title}
                className="lf-process-supply-node"
                style={{ '--lf-supply-delay': `${idx * 0.12}s` }}
              >
                <span className="lf-process-supply-num">{idx + 1}</span>
                <strong>{item.title}</strong>
                <em>{item.time}</em>
                <p>{item.detail}</p>
                {idx < SUPPLY_CHAIN.length - 1 && (
                  <ArrowRightOutlined className="lf-process-supply-arrow" aria-hidden />
                )}
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      <RevealSection>
        <div className="lf-cta-strip lf-process-cta">
          <p>
            <HeartOutlined className="lf-process-cta-heart" aria-hidden />
            Each donation can save up to 3 lives across Kenya!
          </p>
          <Link to="/appointments">
            <Button type="primary" size="large" className="lf-btn-primary lf-process-cta-btn">
              Schedule donation
            </Button>
          </Link>
        </div>
      </RevealSection>
    </div>
  );
}

export default DonationProcess;
