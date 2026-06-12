import './css/theme.css';
import './css/platform.css';
import { initApi } from './api/functions';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navigation, Footer } from './components';
import LifeFlowChatbot from './components/LifeFlowChatbot';

import RegistrationPage from './components/RegistrationPage';
import LoginPage from './components/LoginPage';
import Profile from './components/Profile';
import Home from './components/Home';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import LeaderboardPage from './components/LeaderboardPage';
import AppointmentPage from './components/AppointmentPage';
import StorePage from './components/StorePage';

import Dashboard from './pages/Dashboard';
import BloodEducation from './pages/BloodEducation';
import MythBusting from './pages/MythBusting';
import DonationProcess from './pages/DonationProcess';
import EligibilityChecker from './pages/EligibilityChecker';
import DonorMilestones from './pages/DonorMilestones';
import DonationDrives from './pages/DonationDrives';
import MapsPage from './pages/MapsPage';
import Stories from './pages/Stories';
import DonationHistory from './pages/DonationHistory';
import HealthInsights from './pages/HealthInsights';
import EmergencyAlerts from './pages/EmergencyAlerts';
import DonorCard from './pages/DonorCard';
import BloodBankFinder from './pages/BloodBankFinder';

function App() {
  initApi();
  return (
    <LanguageProvider>
      <div className="App">
        <Router>
          <Navigation />
          <main className="lf-main">
            <Switch>
              <Route path="/" exact component={Dashboard} />
              <Route path="/learn/blood-types" exact component={BloodEducation} />
              <Route path="/learn/myths" exact component={MythBusting} />
              <Route path="/learn/process" exact component={DonationProcess} />
              <Route path="/eligibility-checker" exact component={EligibilityChecker} />
              <Route path="/milestones" exact component={DonorMilestones} />
              <Route path="/drives" exact component={DonationDrives} />
              <Route path="/stories" exact component={Stories} />
              <Route path="/donation-history" exact component={DonationHistory} />
              <Route path="/health-insights" exact component={HealthInsights} />
              <Route path="/nearby-donors" exact component={() => <MapsPage type="donors" />} />
              <Route path="/blood-banks" exact component={BloodBankFinder} />
              <Route path="/emergency-alerts" exact component={EmergencyAlerts} />
              <Route path="/donor-card" exact component={DonorCard} />
              <Route path="/appointments" exact component={AppointmentPage} />
              <Route path="/leaderboard" exact component={LeaderboardPage} />
              <Route path="/store" exact component={StorePage} />
              <Route path="/register" exact component={RegistrationPage} />
              <Route path="/login" exact component={LoginPage} />
              <Route path="/profile" exact component={Profile} />
              <Route path="/about" exact component={AboutUs} />
              <Route path="/contact" exact component={ContactUs} />
              <Route path="/home" exact component={Home} />
            </Switch>
          </main>
          <Footer />
          <LifeFlowChatbot />
        </Router>
      </div>
    </LanguageProvider>
  );
}

export default App;
