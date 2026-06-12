import React, { useState } from 'react';
import { Form, Button, Progress } from 'antd';
import {
  WarningOutlined,
  CheckCircleOutlined,
  UserOutlined,
  DashboardOutlined,
  HeartOutlined,
  MedicineBoxOutlined,
  GlobalOutlined,
  SafetyOutlined,
  HistoryOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { PageHero, SectionHeader, InfoBanner } from '../components/layout';
import { KENYA } from '../constants/kenya';
import '../css/EligibilityChecker.css';

const QUESTIONS = [
  {
    name: 'age',
    label: 'What is your age?',
    hint: 'KNBTS accepts donors from 16 with parental consent.',
    icon: UserOutlined,
    type: 'radio',
    options: [
      { label: 'Under 16', value: 'under16' },
      { label: '16–17 (with consent)', value: '16-17' },
      { label: '18–65', value: '18-65' },
      { label: 'Over 65', value: 'over65' },
    ],
  },
  {
    name: 'weight',
    label: 'What is your weight?',
    hint: `Minimum ${KENYA.minWeightKg} kg required for whole blood donation in Kenya.`,
    icon: DashboardOutlined,
    type: 'radio',
    options: [
      { label: 'Under 50 kg', value: 'underweight' },
      { label: '50–68 kg', value: 'normal' },
      { label: 'Over 68 kg', value: 'overweight' },
    ],
  },
  {
    name: 'health',
    label: 'Current health status',
    hint: 'Select all that apply to you right now.',
    icon: HeartOutlined,
    type: 'checkbox',
    options: [
      { label: 'I feel healthy with no cold or flu symptoms', value: 'healthy' },
      { label: 'I have a current cold or flu', value: 'sick' },
      { label: "I'm recovering from illness (waiting period)", value: 'recovering' },
      { label: 'I have no chronic health conditions', value: 'no-chronic' },
    ],
  },
  {
    name: 'medications',
    label: 'Are you taking any medications?',
    hint: 'Many common medications are fine — staff will confirm on site.',
    icon: MedicineBoxOutlined,
    type: 'radio',
    options: [
      { label: 'No medications', value: 'none' },
      { label: 'Blood pressure medication', value: 'bp-meds' },
      { label: 'Antibiotics (current course)', value: 'antibiotics' },
      { label: 'Blood thinners (Warfarin, Aspirin)', value: 'blood-thinners' },
      { label: 'Other medications', value: 'other' },
    ],
  },
  {
    name: 'travel',
    label: 'Recent travel history',
    hint: 'Some destinations require a deferral period before donating.',
    icon: GlobalOutlined,
    type: 'radio',
    options: [
      { label: 'No recent travel outside Kenya', value: 'no-travel' },
      { label: 'Traveled internationally in last 6 months', value: 'international' },
      { label: 'Traveled to high malaria-risk areas', value: 'endemic' },
    ],
  },
  {
    name: 'piercings',
    label: 'Piercings or tattoos',
    hint: 'Licensed facilities: 6-month wait. Unlicensed may defer longer.',
    icon: SafetyOutlined,
    type: 'radio',
    options: [
      { label: 'No piercings or tattoos', value: 'none' },
      { label: 'Tattoo/piercing over 6 months ago (licensed)', value: 'old-licensed' },
      { label: 'Tattoo/piercing within 6 months', value: 'recent' },
      { label: 'Tattoo from unlicensed facility', value: 'unlicensed' },
    ],
  },
  {
    name: 'lastDonation',
    label: 'When was your last blood donation?',
    hint: 'Whole blood donors wait 90 days between donations in Kenya.',
    icon: HistoryOutlined,
    type: 'radio',
    options: [
      { label: 'Never donated before', value: 'never' },
      { label: 'More than 3 months ago', value: 'eligible' },
      { label: 'Less than 3 months ago', value: 'too-soon' },
      { label: "Don't remember", value: 'unsure' },
    ],
  },
];

const TIPS = [
  { value: '50 kg', label: 'Minimum weight' },
  { value: '90 days', label: 'Between donations' },
  { value: '16+', label: 'Minimum age' },
  { value: '450 ml', label: 'Standard unit' },
];

function OptionGroup({ value, onChange, options, type }) {
  const toggleCheckbox = (optValue) => {
    const current = value || [];
    const next = current.includes(optValue)
      ? current.filter((v) => v !== optValue)
      : [...current, optValue];
    onChange(next);
  };

  return (
    <div className="lf-elig-options" role={type === 'radio' ? 'radiogroup' : 'group'}>
      {options.map((opt, idx) => {
        const selected = type === 'radio'
          ? value === opt.value
          : (value || []).includes(opt.value);

        return (
          <button
            key={opt.value}
            type="button"
            role={type === 'radio' ? 'radio' : 'checkbox'}
            aria-checked={selected}
            className={`lf-elig-option${selected ? ' is-selected' : ''}`}
            style={{ '--lf-elig-opt-delay': `${idx * 0.05}s` }}
            onClick={() => (type === 'radio' ? onChange(opt.value) : toggleCheckbox(opt.value))}
          >
            <span className="lf-elig-option-marker" aria-hidden />
            <span className="lf-elig-option-label">{opt.label}</span>
            {selected && <CheckCircleOutlined className="lf-elig-option-check" aria-hidden />}
          </button>
        );
      })}
    </div>
  );
}

function EligibilityResult({ result, onRetry }) {
  const isEligible = result.eligible;

  return (
    <div className={`lf-elig-result${isEligible ? ' is-success' : ' is-warning'}`}>
      <div className="lf-elig-result-hero">
        <div className="lf-elig-result-icon" aria-hidden>
          {isEligible ? <CheckCircleOutlined /> : <WarningOutlined />}
        </div>
        <h2>{isEligible ? "You're eligible to donate!" : 'Not currently eligible'}</h2>
        <p>
          {isEligible
            ? 'Your responses meet general KNBTS guidelines. Book your appointment on LifeFlow today.'
            : 'Please address the items below before attempting to donate.'}
        </p>
      </div>

      <div className="lf-elig-result-grid">
        {isEligible && (
          <div className="lf-elig-result-card lf-elig-score-card">
            <p className="lf-elig-result-card-title">Eligibility score</p>
            <Progress
              type="circle"
              percent={result.score}
              strokeColor={{ '0%': 'var(--lf-teal)', '100%': 'var(--lf-teal-light)' }}
              width={120}
              strokeWidth={8}
            />
          </div>
        )}

        <div className={`lf-elig-result-card${!isEligible ? ' lf-elig-result-card-wide' : ''}`}>
          <p className="lf-elig-result-card-title">
            {isEligible ? 'Next steps' : 'Issues to address'}
          </p>
          <ul className="lf-elig-result-list">
            {(isEligible ? result.recommendations : result.issues).map((item, idx) => (
              <li key={item} style={{ '--lf-elig-list-delay': `${idx * 0.08}s` }}>
                {isEligible ? (
                  <CheckCircleOutlined className="lf-elig-list-icon success" />
                ) : (
                  <WarningOutlined className="lf-elig-list-icon warning" />
                )}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lf-elig-result-actions">
        {isEligible ? (
          <>
            <Link to="/appointments">
              <Button type="primary" size="large" className="lf-btn-primary">Book appointment</Button>
            </Link>
            <Link to="/learn/process">
              <Button size="large">Learn the process</Button>
            </Link>
          </>
        ) : (
          <>
            <Button type="primary" size="large" className="lf-btn-primary" onClick={onRetry}>
              Try again
            </Button>
            <Link to="/contact">
              <Button size="large">Contact us</Button>
            </Link>
          </>
        )}
        <Button type="link" icon={<ReloadOutlined />} onClick={onRetry}>
          Retake quiz
        </Button>
      </div>
    </div>
  );
}

function EligibilityChecker() {
  const [form] = Form.useForm();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState('next');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const totalSteps = QUESTIONS.length;
  const progress = Math.round(((step + 1) / totalSteps) * 100);
  const current = QUESTIONS[step];
  const StepIcon = current?.icon;

  const checkEligibility = (values) => {
    setLoading(true);
    setTimeout(() => {
      let eligibilityScore = 100;
      const issues = [];
      let eligible = true;

      if (values.age === 'under16') {
        eligible = false;
        issues.push('Minimum age is 16 years (with consent for 16–17) per KNBTS guidelines');
      } else if (values.age === 'over65') {
        eligibilityScore -= 5;
      }
      if (values.weight === 'underweight') {
        eligible = false;
        issues.push(`Minimum weight requirement is ${KENYA.minWeightKg} kg (KNBTS/Kenya Red Cross)`);
      }
      if (values.health?.includes('sick')) {
        eligible = false;
        issues.push('Must wait until fully recovered from illness');
      }
      if (values.medications === 'blood-thinners') {
        eligible = false;
        issues.push('Blood thinners may require special approval');
      }
      if (values.travel === 'endemic') {
        eligible = false;
        issues.push('Recent travel to endemic areas requires waiting period');
      }
      if (values.piercings === 'recent' || values.piercings === 'unlicensed') {
        eligible = false;
        issues.push('Must wait 6 months from tattoo/piercing date (Kenya guidelines)');
      }
      if (values.lastDonation === 'too-soon') {
        eligible = false;
        issues.push('Must wait 3 months (90 days) between whole blood donations in Kenya');
      }

      setResult({
        eligible,
        score: Math.max(0, eligibilityScore),
        issues,
        recommendations: eligible
          ? ['Great! You can likely donate today', 'Book an appointment at your nearest centre', 'Drink plenty of water before donating']
          : ['Address the issues above', 'Consult with blood bank staff', 'Try again after the waiting period'],
      });
      setLoading(false);
    }, 1400);
  };

  const goNext = async () => {
    try {
      await form.validateFields([current.name]);
      if (step < totalSteps - 1) {
        setDirection('next');
        setStep((s) => s + 1);
      } else {
        form.submit();
      }
    } catch {
      /* validation shown by form */
    }
  };

  const goBack = () => {
    if (step > 0) {
      setDirection('back');
      setStep((s) => s - 1);
    }
  };

  const handleRetry = () => {
    setResult(null);
    setStep(0);
    setDirection('next');
    form.resetFields();
  };

  return (
    <div className="lf-page lf-eligibility-page">
      <PageHero
        badge="Screening Tool"
        title="Eligibility Checker"
        subtitle="Quick quiz aligned with KNBTS and Kenya Red Cross guidelines — weight, age, health, and travel."
      />

      <InfoBanner tone="warning" title="General guidance only" icon="⚕">
        Final eligibility is determined by medical staff at the donation centre.
      </InfoBanner>

      {!result ? (
        <div className="lf-eligibility-layout">
          <aside className="lf-eligibility-aside">
            <div className="lf-elig-aside-card">
              <SectionHeader title="Kenya guidelines" description="Key thresholds used in this quiz." />
              <div className="lf-elig-tip-grid">
                {TIPS.map((tip, idx) => (
                  <div className="lf-elig-tip" key={tip.label} style={{ '--lf-elig-tip-delay': `${idx * 0.08}s` }}>
                    <strong>{tip.value}</strong>
                    <span>{tip.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lf-elig-step-dots" aria-label={`Question ${step + 1} of ${totalSteps}`}>
              {QUESTIONS.map((q, idx) => (
                <span
                  key={q.name}
                  className={`lf-elig-dot${idx === step ? ' is-active' : ''}${idx < step ? ' is-done' : ''}`}
                />
              ))}
            </div>
          </aside>

          <div className="lf-eligibility-quiz">
            <div className="lf-elig-progress-wrap">
              <div className="lf-elig-progress-meta">
                <span>Question {step + 1} of {totalSteps}</span>
                <span>{progress}%</span>
              </div>
              <div className="lf-elig-progress-track">
                <div className="lf-elig-progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <Form form={form} layout="vertical" onFinish={checkEligibility}>
              <div
                key={current.name}
                className={`lf-elig-step-card lf-elig-step-${direction}`}
              >
                <div className="lf-elig-step-header">
                  <span className="lf-elig-step-icon" aria-hidden>
                    <StepIcon />
                  </span>
                  <div>
                    <h3>{current.label}</h3>
                    <p>{current.hint}</p>
                  </div>
                </div>

                <Form.Item
                  name={current.name}
                  rules={[{
                    required: true,
                    message: current.type === 'checkbox' ? 'Select at least one option' : 'Pick an option to continue',
                  }]}
                  className="lf-elig-form-item"
                >
                  <OptionGroup options={current.options} type={current.type} />
                </Form.Item>
              </div>

              <div className="lf-elig-nav">
                <Button
                  size="large"
                  icon={<ArrowLeftOutlined />}
                  onClick={goBack}
                  disabled={step === 0 || loading}
                >
                  Back
                </Button>
                <Button
                  type="primary"
                  size="large"
                  className="lf-btn-primary lf-elig-next-btn"
                  icon={step === totalSteps - 1 ? undefined : <ArrowRightOutlined />}
                  loading={loading && step === totalSteps - 1}
                  onClick={goNext}
                >
                  {step === totalSteps - 1 ? 'Check my eligibility' : 'Continue'}
                </Button>
              </div>
            </Form>

            {loading && (
              <div className="lf-elig-loading" role="status" aria-live="polite">
                <div className="lf-elig-loading-ring" aria-hidden />
                <p>Analyzing your responses…</p>
                <span>Matching against KNBTS guidelines</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <EligibilityResult result={result} onRetry={handleRetry} />
      )}
    </div>
  );
}

export default EligibilityChecker;
