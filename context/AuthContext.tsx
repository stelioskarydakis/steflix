"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  getSession,
  saveSession,
  removeSession,
  type AuthSession,
  type AuthUser,
  findUserByEmail,
  addUser,
  ensureDemoUserInStore,
} from "@/lib/auth";

type AuthContextValue = {
  session: AuthSession | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signup: (params: {
    name: string;
    email: string;
    password: string;
  }) => Promise<{ success: true } | { success: false; error: string }>;
  loginWithEmailPassword: (params: {
    email: string;
    password: string;
  }) => Promise<{ success: true } | { success: false; error: string }>;
  login: (session: AuthSession) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    ensureDemoUserInStore();
    const existingSession = getSession();
    if (existingSession) {
      saveSession(existingSession);
    } else {
      removeSession();
    }
    queueMicrotask(() => {
      if (!cancelled) {
        setSession(existingSession);
        setIsLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback((newSession: AuthSession) => {
    saveSession(newSession);
    setSession(newSession);
  }, []);

  const createSessionFromUser = useCallback((user: AuthUser): AuthSession => {
    const token = `mock_jwt_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2)}`;
    const newSession: AuthSession = { token, user };
    saveSession(newSession);
    setSession(newSession);
    return newSession;
  }, []);

  const signup: AuthContextValue["signup"] = useCallback(
    async ({ name, email, password }) => {
      const existing = findUserByEmail(email);
      if (existing) {
        return { success: false as const, error: "Email is already registered" };
      }

      const stored = addUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        avatar: undefined,
      });

      createSessionFromUser({
        id: stored.id,
        name: stored.name,
        email: stored.email,
        avatar: stored.avatar,
      });

      return { success: true as const };
    },
    [createSessionFromUser]
  );

  const loginWithEmailPassword: AuthContextValue["loginWithEmailPassword"] =
    useCallback(
      async ({ email, password }) => {
        const existing = findUserByEmail(email);

        if (existing && existing.password === password) {
          createSessionFromUser({
            id: existing.id,
            name: existing.name,
            email: existing.email,
            avatar: existing.avatar,
          });
          return { success: true as const };
        }

        return {
          success: false as const,
          error: "Invalid email or password",
        };
      },
      [createSessionFromUser]
    );

  const logout = useCallback(() => {
    removeSession();
    setSession(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      isAuthenticated: session !== null,
      isLoading,
      signup,
      loginWithEmailPassword,
      login,
      logout,
    }),
    [session, isLoading, signup, loginWithEmailPassword, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
