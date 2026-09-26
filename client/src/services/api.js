import axios from 'axios';
import { getAccessToken, clearAccessToken } from '../utils/storage';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

const api = axios.create({ baseURL: API_BASE_URL });

// Attach the signed-in user's access token by default. A call that needs a
// registration or password-reset token instead passes its own Authorization
// header explicitly, which always wins (see authService.js).
api.interceptors.request.use((config) => {
  if (!config.headers?.Authorization) {
    const token = getAccessToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// A 401 on a request that used the *stored* access token means the session
// is gone (expired/revoked/logged out elsewhere) — clear it and send the
// user to log in. Registration/reset flows supply their own bearer token and
// handle their own 401s (an expired step token), so they are left alone here.
let redirecting = false;
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const usedStoredToken = !error?.config?.__explicitAuth;
    if (status === 401 && usedStoredToken && getAccessToken()) {
      clearAccessToken();
      if (!redirecting && typeof window !== 'undefined') {
        redirecting = true;
        const next = window.location.pathname + window.location.search;
        window.location.assign(`/login?sessionExpired=1&next=${encodeURIComponent(next)}`);
      }
    }
    return Promise.reject(error);
  }
);

export function withBearer(token) {
  return { headers: { Authorization: `Bearer ${token}` }, __explicitAuth: true };
}

export default api;
