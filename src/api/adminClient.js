import { webConfig } from '../config';

const TOKEN_STORAGE_KEY = 'codsync.admin.jwt';
const EMAIL_STORAGE_KEY = 'codsync.admin.email';

export function loadAdminSession() {
  try {
    return {
      token: sessionStorage.getItem(TOKEN_STORAGE_KEY) || '',
      email: sessionStorage.getItem(EMAIL_STORAGE_KEY) || '',
    };
  } catch {
    return { token: '', email: '' };
  }
}

export function saveAdminSession(token, email) {
  try {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    if (email) sessionStorage.setItem(EMAIL_STORAGE_KEY, email);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function clearAdminSession() {
  try {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(EMAIL_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function loginAdmin(email, password) {
  let res;
  try {
    res = await fetch(`${webConfig.apiUrl}/api/admin/login`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: email.trim(), password }),
    });
  } catch {
    throw new Error(`Could not reach ${webConfig.apiUrl}. Check your connection or backend status.`);
  }

  const text = await res.text();
  let json = {};
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = {};
  }

  if (!res.ok || !json.accessToken) {
    throw new Error(json?.message || `Sign in failed (${res.status})`);
  }

  const signedEmail = json.email || email.trim();
  saveAdminSession(json.accessToken, signedEmail);
  return { token: json.accessToken, email: signedEmail };
}

export async function fetchAdminUsers(token) {
  let res;
  try {
    res = await fetch(`${webConfig.apiUrl}/api/admin/users`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
  } catch {
    throw new Error(`Could not reach ${webConfig.apiUrl}. Check your connection or backend status.`);
  }

  const text = await res.text();
  let json = {};
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = {};
  }

  if (!res.ok) {
    const err = new Error(json?.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }

  return json;
}
