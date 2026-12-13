const SERVER_URL = import.meta.env.VITE_SERVER_BASE_URL;
const AUTH_URL = `${SERVER_URL}/auth`;
const REQUESTS_URL = `${SERVER_URL}/requests`;
const RESPONSES_URL = `${SERVER_URL}/responses`;

export { SERVER_URL, AUTH_URL, REQUESTS_URL, RESPONSES_URL };
