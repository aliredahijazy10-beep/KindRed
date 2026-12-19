// "" online (same address as the site), "http://127.0.0.1:4000" on your computer
const SERVER_URL = import.meta.env.VITE_SERVER_BASE_URL ?? "";
const AUTH_URL = `${SERVER_URL}/auth`;
const REQUESTS_URL = `${SERVER_URL}/requests`;
const RESPONSES_URL = `${SERVER_URL}/responses`;
const DONORS_URL = `${SERVER_URL}/donors`;
const ADMINS_URL = `${SERVER_URL}/admins`;

export {
  SERVER_URL,
  AUTH_URL,
  REQUESTS_URL,
  RESPONSES_URL,
  DONORS_URL,
  ADMINS_URL,
};
