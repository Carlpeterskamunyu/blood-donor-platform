import React, { useState, useEffect } from 'react';
import { Link, withRouter, useHistory } from 'react-router-dom';
import { Menu, Dropdown, Button, Select } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import Cookies from 'universal-cookie';
import BrandIcon from './BrandIcon';
import { useLanguage } from '../i18n/LanguageContext';
import { logout as logoutApi } from '../api/functions';
import '../css/Navigation.css';

const cookies = new Cookies();

function Navigation({ location }) {
  const { t, lang, changeLanguage, languageOptions } = useLanguage();
  const history = useHistory();
  const [isAuthenticated, setIsAuthenticated] = useState(!!cookies.get('Authorization'));

  useEffect(() => {
    setIsAuthenticated(!!cookies.get('Authorization'));
  }, [location.pathname]);

  const handleLogout = async () => {
    await logoutApi();
    setIsAuthenticated(false);
    history.push('/login');
  };

  const menuLink = (to, label) => (
    <Menu.Item key={to}><Link to={to}>{label}</Link></Menu.Item>
  );

  const learnMenu = (
    <Menu>
      {menuLink('/learn/blood-types', t.nav.bloodTypes)}
      {menuLink('/learn/myths', t.nav.myths)}
      {menuLink('/learn/process', t.nav.process)}
    </Menu>
  );

  const communityMenu = (
    <Menu>
      {menuLink('/milestones', t.nav.milestones)}
      {menuLink('/drives', t.nav.drives)}
      {menuLink('/stories', t.nav.stories)}
      {menuLink('/leaderboard', t.nav.leaderboard)}
    </Menu>
  );

  const toolsMenu = (
    <Menu>
      {menuLink('/eligibility-checker', t.nav.eligibility)}
      {menuLink('/nearby-donors', t.nav.nearby)}
      {menuLink('/blood-banks', t.nav.bloodBanks)}
      {menuLink('/donor-card', t.nav.donorCard)}
      {menuLink('/emergency-alerts', t.nav.emergency)}
    </Menu>
  );

  const accountMenu = (
    <Menu>
      {menuLink('/profile', t.nav.profile)}
      {menuLink('/donation-history', t.nav.history)}
      {menuLink('/health-insights', t.nav.health)}
      {menuLink('/appointments', t.nav.appointments)}
      {menuLink('/store', t.nav.store)}
    </Menu>
  );

  return (
    <header className="lf-nav">
      <nav className="lf-nav-inner">
        <Link to="/" className="lf-nav-brand">
          <BrandIcon size={36} className="lf-nav-logo" />
          <span>
            <strong>{t.brand}</strong>
            <small>{t.tagline}</small>
          </span>
        </Link>

        <div className="lf-nav-links">
          <Link to="/">{t.nav.home}</Link>
          <Dropdown overlay={learnMenu} trigger={['click']}>
            <button type="button" className="lf-nav-dropdown">{t.nav.learn} ▾</button>
          </Dropdown>
          <Dropdown overlay={communityMenu} trigger={['click']}>
            <button type="button" className="lf-nav-dropdown">{t.nav.community} ▾</button>
          </Dropdown>
          <Dropdown overlay={toolsMenu} trigger={['click']}>
            <button type="button" className="lf-nav-dropdown">{t.nav.tools} ▾</button>
          </Dropdown>
          <Link to="/about">{t.nav.about}</Link>
          <Link to="/contact">{t.nav.contact}</Link>
          {isAuthenticated && (
            <Dropdown overlay={accountMenu} trigger={['click']}>
              <button type="button" className="lf-nav-dropdown">{t.nav.account} ▾</button>
            </Dropdown>
          )}
        </div>

        <div className="lf-nav-actions">
          <Select
            value={lang}
            onChange={changeLanguage}
            size="small"
            className="lf-lang-select"
            options={languageOptions.map((o) => ({ value: o.code, label: `${o.flag} ${o.label}` }))}
          />
          {!isAuthenticated ? (
            <>
              <Link to="/login"><Button type="text" className="lf-nav-login">{t.nav.login}</Button></Link>
              <Link to="/register"><Button type="primary" className="lf-btn-primary">{t.nav.register}</Button></Link>
            </>
          ) : (
            <>
              <Link to="/profile"><Button type="primary" className="lf-btn-primary">{t.nav.profile}</Button></Link>
              <Button
                type="default"
                className="lf-nav-logout"
                icon={<LogoutOutlined />}
                onClick={handleLogout}
              >
                {t.nav.logout}
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default withRouter(Navigation);
