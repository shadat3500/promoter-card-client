import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  findAccountByUsername,
  registerAccount,
  getAdminImpersonatedVenue,
  isAdminImpersonating,
  clearAdminImpersonation,
} from '@/react-app/lib/promoterCardLocal';

interface Venue {
  id: number;
  name: string;
  username: string;
  logo_url?: string;
  google_review_url?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isAdminMode: boolean;           // true when admin is impersonating
  venue: Venue | null;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  exitAdminMode: () => void;      // exit impersonation, return to admin dashboard
  updateVenue: (venue: Venue) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function toSessionVenue(account: { id: number; name: string; username: string }): Venue {
  return { id: account.id, name: account.name, username: account.username };
}

const SESSION_KEY = 'promotercard_venue';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [venue, setVenue] = useState<Venue | null>(null);

  useEffect(() => {
    // Priority 1: admin is impersonating a venue
    if (isAdminImpersonating()) {
      const impersonated = getAdminImpersonatedVenue();
      if (impersonated) {
        setVenue(toSessionVenue(impersonated));
        setIsAuthenticated(true);
        setIsAdminMode(true);
        return;
      }
    }

    // Priority 2: normal venue session
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Venue;
        setVenue(parsed);
        setIsAuthenticated(true);
        setIsAdminMode(false);
      } catch {
        sessionStorage.removeItem(SESSION_KEY);
      }
    }
  }, []);

  const login = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const account = findAccountByUsername(username);
    if (!account || account.password !== password) {
      return { success: false, error: 'Invalid username or password' };
    }
    const v = toSessionVenue(account);
    setIsAuthenticated(true);
    setIsAdminMode(false);
    setVenue(v);
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(v));
    return { success: true };
  };

  const register = async (name: string, username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const account = registerAccount(name, username, password);
      const v = toSessionVenue(account);
      setIsAuthenticated(true);
      setIsAdminMode(false);
      setVenue(v);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(v));
      return { success: true };
    } catch (e) {
      if (e instanceof Error && e.message === 'USERNAME_TAKEN') {
        return { success: false, error: 'Username already registered' };
      }
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsAdminMode(false);
    setVenue(null);
    sessionStorage.removeItem(SESSION_KEY);
  };

  // Exit admin impersonation and go back to admin dashboard
  const exitAdminMode = () => {
    clearAdminImpersonation();
    setIsAuthenticated(false);
    setIsAdminMode(false);
    setVenue(null);
  };

  const updateVenue = (updatedVenue: Venue) => {
    setVenue(updatedVenue);
    if (!isAdminMode) {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(updatedVenue));
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isAdminMode, venue, login, register, logout, exitAdminMode, updateVenue }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
