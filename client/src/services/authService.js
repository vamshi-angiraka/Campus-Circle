import api from './api';

export const sendOtp = (phone) => api.post('/auth/send-otp', { phone });

export const verifyOtp = async (phone, otp_code) => {
  const { data } = await api.post('/auth/verify-otp', { phone, otp_code });
  localStorage.setItem('cc_access_token', data.access_token);
  return data;
};

export const logout = () => localStorage.removeItem('cc_access_token');
