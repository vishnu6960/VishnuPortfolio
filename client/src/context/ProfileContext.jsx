import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [state, setState] = useState({ profile: null, loading: true, error: null });

  const load = useCallback(async () => {
    setState({ profile: null, loading: true, error: null });
    try {
      const res = await fetch('/api/profile');
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setState({ profile: await res.json(), loading: false, error: null });
    } catch (err) {
      setState({ profile: null, loading: false, error: err.message });
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return <ProfileContext.Provider value={{ ...state, reload: load }}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
}
