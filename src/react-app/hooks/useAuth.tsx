import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Venue {
  id: number;
  name: string;
  username: string;
  logo_url?: string;
  google_review_url?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  venue: Venue | null;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateVenue: (venue: Venue) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [venue, setVenue] = useState<Venue | null>(null);

  useEffect(() => {
    // Check if venue is already logged in
    const storedVenue = sessionStorage.getItem('promotercard_venue');
    if (storedVenue) {
      try {
        const parsedVenue = JSON.parse(storedVenue);
        setVenue(parsedVenue);
        setIsAuthenticated(true);
      } catch {
        sessionStorage.removeItem('promotercard_venue');
      }
    }
  }, []);

  const login = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch('/api/venues/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      
      const data = await response.json();
      
      if (data.success && data.venue) {
        setIsAuthenticated(true);
        setVenue(data.venue);
        sessionStorage.setItem('promotercard_venue', JSON.stringify(data.venue));
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Invalid username or password' };
      }
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const register = async (name: string, username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch('/api/venues/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, username, password }),
      });
      
      const data = await response.json();
      
      if (data.success && data.venue) {
        setIsAuthenticated(true);
        setVenue(data.venue);
        sessionStorage.setItem('promotercard_venue', JSON.stringify(data.venue));
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Registration failed' };
      }
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setVenue(null);
    sessionStorage.removeItem('promotercard_venue');
  };

  const updateVenue = (updatedVenue: Venue) => {
    setVenue(updatedVenue);
    sessionStorage.setItem('promotercard_venue', JSON.stringify(updatedVenue));
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, venue, login, register, logout, updateVenue }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
