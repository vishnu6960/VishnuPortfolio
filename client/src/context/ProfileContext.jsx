import { createContext, useContext } from 'react';
// Content is bundled at build time from the same file the Express API serves,
// so the site also works on static hosting such as GitHub Pages.
import { profile } from '../../../server/data/profile.js';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  return <ProfileContext.Provider value={{ profile }}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used inside ProfileProvider');
  return ctx;
}
