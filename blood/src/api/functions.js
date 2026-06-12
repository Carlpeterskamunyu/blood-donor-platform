import axios from 'axios';
import Cookies from 'universal-cookie';

const cookies = new Cookies();

// Use CRA proxy in dev (package.json "proxy") — avoids CORS issues.
// Set REACT_APP_API_URL for production, e.g. http://localhost:8000
axios.defaults.baseURL = process.env.REACT_APP_API_URL || '';
axios.defaults.headers.post['Content-Type'] = 'application/json';

function initApi() {
  const token = cookies.get('Authorization');
  if (token) {
    axios.defaults.headers.common.Authorization = `Token ${token}`;
  }
}

const authHeader = () => ({
  Authorization: `Token ${cookies.get('Authorization')}`,
});

const createUser = async (username, email, password, blood_type = 'O+') => {
  const response = await axios.post('/create-user/', { username, email, password, blood_type });
  return response.data;
};

const login = async (username, password) => {
  const res = await axios.post('/dj-rest-auth/login/', { username, password });
  if (res.status === 200) {
    axios.defaults.headers.common.Authorization = `Token ${res.data.key}`;
    cookies.set('Authorization', res.data.key, { path: '/' });
    return true;
  }
  return false;
};

const logout = async () => {
  try {
    await axios.post('/dj-rest-auth/logout/', {}, { headers: authHeader() });
  } catch {
    /* still clear local session */
  }
  delete axios.defaults.headers.common.Authorization;
  cookies.remove('Authorization', { path: '/' });
  return true;
};

const getUser = async () => {
  const response = await axios.get('/get-user/', { headers: authHeader() });
  return response.data;
};

const getUserByPk = async (pk) => {
  const response = await axios.get(`/get-user/${pk}/`);
  return response.data;
};

const updateUser = async (username, data) => {
  const response = await axios.patch(`/patch-user/${username}/`, data, { headers: authHeader() });
  return response.status === 200 ? response.data : null;
};

const updateProfile = async (data) => {
  const response = await axios.patch('/update-profile/', data, { headers: authHeader() });
  return response.data;
};

const createBloodCenter = async (name, email, address) => {
  const response = await axios.post('/create-center/', { name, email, address });
  return response.status === 201;
};

const getBloodCenters = async (query = '') => {
  const response = await axios.get('/get-centers/', { params: query ? { q: query } : {} });
  return response.data;
};

const createAppointment = async (booked, start_time, end_time, donation_type, centerName) => {
  const encoded = encodeURIComponent(centerName);
  const response = await axios.post(
    `/create-appointment/${encoded}/`,
    { booked, start_time, end_time, donation_type },
    { headers: authHeader() }
  );
  return response.data;
};

const deleteAppointment = async (pk) => {
  const response = await axios.delete(`/delete-appointment/${pk}/`, { headers: authHeader() });
  return response.status === 200;
};

const getAppointmentsByUser = async () => {
  const response = await axios.get('/get-appointments/', { headers: authHeader() });
  return response.data;
};

const getAppointmentsByCenter = async (centerName) => {
  const encoded = encodeURIComponent(centerName);
  const response = await axios.get(`/get-appointments/${encoded}/`);
  return response.data;
};

const getDonationHistory = async () => {
  const response = await axios.get('/donation-history/', { headers: authHeader() });
  return response.data;
};

const getHealthInsights = async () => {
  const response = await axios.get('/health-insights/', { headers: authHeader() });
  return response.data;
};

const getLeaderboard = async () => {
  const response = await axios.get('/get-leaderboard/');
  return response.data;
};

const createCoupon = async (coupon_val) => {
  const response = await axios.post('/create-coupon/', { coupon_val });
  return response.status === 201;
};

const getCoupons = async () => {
  const response = await axios.get('/get-coupons/');
  return response.data;
};

const getDonationDrives = async () => {
  const response = await axios.get('/get-drives/');
  return response.data;
};

const signupDrive = async (driveId) => {
  const response = await axios.post(`/signup-drive/${driveId}/`, {}, { headers: authHeader() });
  return response.data;
};

const getStories = async () => {
  const response = await axios.get('/get-stories/');
  return response.data;
};

const submitStory = async (data) => {
  const headers = cookies.get('Authorization') ? authHeader() : {};
  const response = await axios.post('/get-stories/', data, { headers });
  return response.data;
};

const submitContactMessage = async (data) => {
  const response = await axios.post('/contact/', data);
  return response.data;
};

const getEmergencyAlerts = async (bloodType = '') => {
  const response = await axios.get('/get-alerts/', { params: bloodType ? { blood_type: bloodType } : {} });
  return response.data;
};

const getDonorPins = async (bloodType = '') => {
  const response = await axios.get('/get-donor-pins/', { params: bloodType ? { blood_type: bloodType } : {} });
  return response.data;
};

const getImpactStats = async () => {
  const headers = cookies.get('Authorization') ? authHeader() : {};
  const response = await axios.get('/impact-stats/', { headers });
  return response.data;
};

const getReminders = async () => {
  const response = await axios.get('/reminders/', { headers: authHeader() });
  return response.data;
};

export {
  initApi,
  createUser, login, logout, getUser, getUserByPk, updateUser, updateProfile,
  createBloodCenter, getBloodCenters, createAppointment, deleteAppointment,
  getAppointmentsByUser, getAppointmentsByCenter, getDonationHistory, getHealthInsights,
  getLeaderboard, createCoupon, getCoupons, getDonationDrives, signupDrive,
  getStories, submitStory, submitContactMessage, getEmergencyAlerts, getDonorPins,
  getImpactStats, getReminders,
};
