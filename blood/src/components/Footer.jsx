import React from 'react';
import { Link } from 'react-router-dom';
import BrandIcon from './BrandIcon';
import { useLanguage } from '../i18n/LanguageContext';
import '../css/Footer.css';

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="lf-footer">
      <div className="lf-footer-inner">
        <div className="lf-footer-brand">
          <strong><BrandIcon size={22} /> {t.brand}</strong>
          <p>{t.tagline}</p>
        </div>
        <div className="lf-footer-links">
          <Link to="/learn/blood-types">{t.nav.bloodTypes}</Link>
          <Link to="/eligibility-checker">{t.nav.eligibility}</Link>
          <Link to="/emergency-alerts">{t.nav.emergency}</Link>
          <Link to="/about">{t.nav.about}</Link>
          <Link to="/contact">{t.nav.contact}</Link>
        </div>
        <p className="lf-footer-copy">© {new Date().getFullYear()} LifeFlow · SandraJoy</p>
      </div>
    </footer>
  );
}

export default Footer;
