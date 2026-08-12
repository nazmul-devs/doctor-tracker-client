import Cookies from 'js-cookie';

const TOKEN_KEY = 'dpp_token';

export function getToken(): string | undefined {
  return Cookies.get(TOKEN_KEY);
}

export function setToken(token: string) {
  // 1 day to match the backend's default JWT expiry (see JWT_EXPIRES_IN)
  Cookies.set(TOKEN_KEY, token, { expires: 1, sameSite: 'lax', path: '/' });
}

export function clearToken() {
  Cookies.remove(TOKEN_KEY, { path: '/' });
}
