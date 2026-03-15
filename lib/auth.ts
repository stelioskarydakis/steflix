const STORAGE_KEY = "steflix_session";
const USERS_KEY = "steflix_users";
const COOKIE_NAME = "steflix_auth";
const COOKIE_MAX_AGE_DAYS = 7;

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

type StoredUser = AuthUser & {
  password: string;
};

export type AuthSession = {
  token: string;
  user: AuthUser;
};

function setCookie(name: string, value: string, maxAgeDays: number): void {
  if (typeof document === "undefined") return;
  const maxAge = maxAgeDays * 24 * 60 * 60;
  const opts = `path=/; max-age=${maxAge}; SameSite=Lax` + (document.location?.protocol === "https:" ? "; Secure" : "");
  document.cookie = `${name}=${encodeURIComponent(value)}; ${opts}`;
}

function removeCookie(name: string): void {
  if (typeof document === "undefined") return;
  const opts = "path=/; max-age=0; SameSite=Lax" + (document.location?.protocol === "https:" ? "; Secure" : "");
  document.cookie = `${name}=; ${opts}`;
}

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredUser[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function saveSession(session: AuthSession): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  setCookie(COOKIE_NAME, session.token, COOKIE_MAX_AGE_DAYS);
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function removeSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  removeCookie(COOKIE_NAME);
}

export function setAuthCookie(token: string): void {
  setCookie(COOKIE_NAME, token, COOKIE_MAX_AGE_DAYS);
}

export function syncSessionCookie(): void {
  const session = getSession();
  if (session) saveSession(session);
}

export function removeAuthCookie(): void {
  removeCookie(COOKIE_NAME);
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}

export function getAllUsers(): StoredUser[] {
  return readUsers();
}

export function findUserByEmail(email: string): StoredUser | undefined {
  const normalized = email.trim().toLowerCase();
  return readUsers().find((u) => u.email.toLowerCase() === normalized);
}

export function addUser(user: Omit<StoredUser, "id">): StoredUser {
  const existing = readUsers();
  const id = `user_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const stored: StoredUser = { ...user, id };
  existing.push(stored);
  writeUsers(existing);
  return stored;
}

const DEMO_EMAIL = "demo@steflix.com";
const DEMO_PASSWORD = "Password!!";
const DEMO_USER_ID = "demo-user-id";

/** Ensures the demo user exists in steflix_users. Call once on app init. */
export function ensureDemoUserInStore(): void {
  if (typeof window === "undefined") return;
  if (findUserByEmail(DEMO_EMAIL)) return;
  const existing = readUsers();
  existing.push({
    id: DEMO_USER_ID,
    name: "Demo User",
    email: DEMO_EMAIL,
    password: DEMO_PASSWORD,
  });
  writeUsers(existing);
}

export { COOKIE_NAME, STORAGE_KEY, USERS_KEY };
