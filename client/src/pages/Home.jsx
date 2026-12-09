import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext.jsx';
import { Icon } from '../components/Icons.jsx';
import Reveal from '../components/Reveal.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { asset } from '../utils.js';

const CORE = ['JavaScript', 'TypeScript', 'React.js', 'Node.js', 'Express.js', 'SharePoint Online', 'SPFx', 'REST APIs', 'MongoDB', 'SQL', 'Redux', 'Azure (learning)'];

export default function Home() {
  const { profile } = useProfile();

  return (
    <>
      <section className="hero container">
        <div className="hero__content">
          <p className="hero__status">
            <span className="dot" aria-hidden="true" /> Open to new opportunities
          </p>
          <h1 className="hero__title">
            Hi, I’m <span className="gradient-text">{profile.shortName}</span>.
            <br />
            {profile.headline}.
          </h1>
          <p className="lead hero__lead">{profile.tagline}</p>
          <div className="hero__actions">
            <Link to="/projects" className="btn btn-primary">
              View my work <Icon name="arrowRight" size={18} />
            </Link>
            <Link to="/contact" className="btn btn-ghost">Contact me</Link>
          </div>
          <ul className="hero__meta">
            <li><Icon name="pin" size={16} /> {profile.location}</li>
            <li><Icon name="briefcase" size={16} /> STIC SOFT E-Solutions</li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="hero__link">
                <Icon name="github" size={16} /> GitHub
              </a>
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="portrait">
            <img src={asset(profile.photo)} alt={`Portrait of ${profile.name}`} className="portrait__img" />
            <div className="portrait__chip portrait__chip--top" aria-hidden="true">
              <Icon name="code" size={16} /> JavaScript · React · Node.js
            </div>
            <div className="portrait__chip portrait__chip--mid" aria-hidden="true">
              <Icon name="briefcase" size={16} /> SharePoint · SPFx
            </div>
            <div className="portrait__chip portrait__chip--bottom" aria-hidden="true">
              <strong>{profile.experienceYears}+</strong> years building for the web
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="stats">
          {profile.highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 80} className="stat">
              <strong className="stat__value">{h.value}</strong>
              <span className="stat__label">{h.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section__head">
          <div>
            <p className="eyebrow">What I do</p>
            <h2 className="section__title">Full stack apps and SharePoint solutions</h2>
          </div>
        </div>
        <div className="grid grid-3">
          {profile.services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="card service-card">
              <span className="service-card__icon"><Icon name={s.icon} size={22} /></span>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="muted">{s.detail}</p>
              <ul className="tags">
                {s.tags.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container">
        <Reveal>
          <p className="eyebrow">Core stack</p>
          <ul className="marquee">
            {CORE.map((s) => (
              <li key={s} className="chip">{s}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="section container">
        <div className="section__head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section__title">Projects I’ve shipped</h2>
          </div>
          <Link to="/projects" className="link-arrow">
            All projects <Icon name="arrowRight" size={16} />
          </Link>
        </div>
        <div className="grid grid-3">
          {profile.projects.filter((p) => p.featured).map((p, i) => (
            <Reveal key={p.slug} delay={i * 100}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <Reveal className="cta">
          <h2>Have a full stack or SharePoint project in mind?</h2>
          <p className="muted">I’m happy to talk about roles, collaborations or interesting problems.</p>
          <Link to="/contact" className="btn btn-primary">
            Let’s talk <Icon name="arrowRight" size={18} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
