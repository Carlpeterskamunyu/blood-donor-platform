import React, { useState, useRef, useEffect } from 'react';
import { Input, Button } from 'antd';
import { MessageOutlined, CloseOutlined, SendOutlined } from '@ant-design/icons';
import BrandIcon from './BrandIcon';
import { useLanguage } from '../i18n/LanguageContext';

const KNOWLEDGE = [
  {
    keys: ['eligible', 'eligibility', 'can i donate', 'qualify', 'weight', 'age'],
    answer: 'In Kenya, donors must be 16+ (16-17 with consent), weigh at least 50 kg, and be in good health per KNBTS/Kenya Red Cross guidelines. Tattoos require a 6-month wait. Take our Eligibility Checker at /eligibility-checker!',
  },
  {
    keys: ['blood type', 'o-', 'a+', 'ab', 'rh', 'compatible', 'universal'],
    answer: 'O- is the universal donor for red cells; AB+ is the universal recipient. Rh factor (+/-) affects compatibility. Visit /learn/blood-types for full charts and explanations!',
  },
  {
    keys: ['process', 'what happens', 'needle', 'how long', 'steps'],
    answer: 'Donating whole blood takes about 45-60 minutes total — registration, mini-physical, ~10 min draw, and recovery snacks. See our step-by-step guide at /learn/process!',
  },
  {
    keys: ['myth', 'tattoo', 'afraid', 'pain', 'scared', 'vegetarian', 'diabetes'],
    answer: 'Common myths: tattoos don\'t permanently ban you (wait period applies), donation is usually mild discomfort not severe pain, vegetarians can donate, and many diabetics are eligible. Explore all myths at /learn/myths!',
  },
  {
    keys: ['how often', 'again', 'cooldown', '56', 'wait', 'reminder'],
    answer: 'Whole blood donors in Kenya can donate every 3 months (90 days) per KNBTS. LifeFlow tracks your next eligible date — check /donation-history after logging in!',
  },
  {
    keys: ['find', 'center', 'bank', 'where', 'nearby', 'location', 'map'],
    answer: 'Use our Blood Bank Finder at /blood-banks for Kenya Red Cross, KNBTS, Nairobi Hospital, and Aga Khan centres — with stock levels and wait times. Or try /nearby-donors for the emergency donor map!',
  },
  {
    keys: ['emergency', 'urgent', 'shortage', 'critical', 'hospital'],
    answer: 'Hospitals post urgent requests at /emergency-alerts. If your blood type matches and you\'re eligible, your donation could save lives within hours!',
  },
  {
    keys: ['card', 'wallet', 'donor id', 'digital'],
    answer: 'Your Digital Donor Card at /donor-card shows your blood type, donor ID, and emergency contact — downloadable and print-ready when logged in!',
  },
  {
    keys: ['drive', 'organization', 'community', 'event'],
    answer: 'Organizations host donation drives at /drives with signup pages and live progress bars. Join a drive or start one with your community!',
  },
  {
    keys: ['badge', 'milestone', 'certificate', 'achievement'],
    answer: 'Earn badges at your 1st, 5th, 10th, and 25th donations! View and share achievements at /milestones.',
  },
  {
    keys: ['impact', 'lives saved', 'liters', 'how many'],
    answer: 'Each whole blood donation (~450ml) can help save up to 3 lives! Your personal impact counter is on the Dashboard and Profile.',
  },
  {
    keys: ['hello', 'hi', 'hey', 'help'],
    answer: 'Hello! I can help with eligibility, blood types, the donation process, finding centers, emergency alerts, and more. What would you like to know?',
  },
];

function getBotResponse(input) {
  const lower = input.toLowerCase();
  for (const item of KNOWLEDGE) {
    if (item.keys.some((k) => lower.includes(k))) return item.answer;
  }
  return "I'm not sure about that, but I can help with eligibility, blood types, the donation process, finding blood banks, emergency alerts, and milestones. Try asking about one of those topics!";
}

export default function LifeFlowChatbot() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ from: 'bot', text: t.chatbot.greeting }]);
    }
  }, [open, messages.length, t.chatbot.greeting]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { from: 'bot', text: getBotResponse(text) }]);
    }, 400);
  };

  return (
    <>
      <button
        type="button"
        className="lf-chatbot-fab"
        onClick={() => setOpen(!open)}
        aria-label={t.chatbot.name}
      >
        {open ? <CloseOutlined /> : <MessageOutlined />}
      </button>

      {open && (
        <div className="lf-chatbot-panel">
          <div className="lf-chatbot-header">
            <span className="lf-chatbot-header-brand">
              <BrandIcon size={24} />
              {t.chatbot.name}
            </span>
          </div>
          <div className="lf-chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`lf-chat-msg lf-chat-msg-${msg.from === 'bot' ? 'bot' : 'user'}`}>
                {msg.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>
          <div className="lf-chatbot-input">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onPressEnter={send}
              placeholder={t.chatbot.placeholder}
            />
            <Button type="primary" icon={<SendOutlined />} onClick={send} className="lf-btn-primary" />
          </div>
        </div>
      )}
    </>
  );
}
