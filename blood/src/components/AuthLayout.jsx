import React from 'react';
import { Link } from 'react-router-dom';
import AuthAnimatedIcon from './AuthAnimatedIcon';
import { useLanguage } from '../i18n/LanguageContext';
import { useAnimatedFavicon } from '../hooks/useAnimatedFavicon';
import '../css/Auth.css';

const FLATICON_ATTR = 'https://www.flaticon.com/free-animated-icons/blood-donation';

export default function AuthLayout({ title, subtitle, perks, children, footerText, footerLink, footerLinkLabel }) {
  const { t } = useLanguage();
  useAnimatedFavicon(true);

  return (
    <div className="lf-auth-page">
      <div className="lf-auth-shell">
        <div className="lf-auth-brand">
          <div className="lf-auth-brand-logo">
            <AuthAnimatedIcon size={88} />
          </div>
          <h1>{t.brand}</h1>
          <p>{t.tagline}</p>
          {perks && (
            <ul className="lf-auth-perks">
              {perks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <p className="lf-auth-attribution">
            <a href={FLATICON_ATTR} target="_blank" rel="noopener noreferrer">
              {t.auth.iconCredit}
            </a>
          </p>
        </div>
        <div className="lf-auth-form-panel">
          <h2>{title}</h2>
          {subtitle && <p className="lf-auth-subtitle">{subtitle}</p>}
          {children}
          {footerText && (
            <p className="lf-auth-footer-link">
              {footerText}{' '}
              <Link to={footerLink}>{footerLinkLabel}</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
