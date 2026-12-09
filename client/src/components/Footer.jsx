import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext.jsx';
import { Icon } from './Icons.jsx';

export default function Footer() {
  const { profile } = useProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__name">{profile?.name ?? 'Narugondla Vishnuvardhan'}</p>
          <p className="muted small">© {year} · Built with React, React Router &amp; Node.js</p>
        </div>
        {profile && (
          <div className="footer__links">
            <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
              <Icon name="mail" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
              <Icon name="github" />
            </a>
            <a href={profile.hackerrank} target="_blank" rel="noreferrer" className="icon-btn" aria-label="HackerRank">
              <Icon name="hackerrank" />
            </a>
            <Link to="/contact" className="btn btn-ghost btn-sm">Get in touch</Link>
          </div>
        )}
      </div>
    </footer>
  );
}
