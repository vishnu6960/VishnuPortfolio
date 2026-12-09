import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import { useProfile } from '../context/ProfileContext.jsx';

const TITLES = {
  '/': 'Home',
  '/about': 'About',
  '/experience': 'Experience',
  '/projects': 'Projects',
  '/contact': 'Contact'
};

export default function Layout() {
  const { pathname } = useLocation();
  const { profile, loading, error, reload } = useProfile();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const page = TITLES[pathname] || (pathname.startsWith('/projects/') ? 'Project' : 'Not found');
    document.title = `${page} · Vishnuvardhan`;
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main" className="main">
        {loading && (
          <div className="status container">
            <span className="spinner" aria-hidden="true" />
            <p>Loading portfolio…</p>
          </div>
        )}
        {error && (
          <div className="status container">
            <h2>Couldn’t reach the server</h2>
            <p className="muted">Make sure the API is running on port 5000. ({error})</p>
            <button className="btn btn-primary" onClick={reload}>Try again</button>
          </div>
        )}
        {profile && (
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
