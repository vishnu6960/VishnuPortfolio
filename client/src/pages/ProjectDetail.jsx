import { Link, useParams } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext.jsx';
import { Icon } from '../components/Icons.jsx';
import Reveal from '../components/Reveal.jsx';
import NotFound from './NotFound.jsx';
import { asset } from '../utils.js';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { profile } = useProfile();
  const project = profile.projects.find((p) => p.slug === slug);
  if (!project) return <NotFound />;

  // "Next project" cycles within the same category.
  const siblings = profile.projects.filter((p) => p.category === project.category);
  const next = siblings[(siblings.indexOf(project) + 1) % siblings.length];
  const category = profile.projectCategories.find((c) => c.id === project.category);

  return (
    <article className="container project-detail">
      <Link to={`/projects?category=${project.category}`} className="link-arrow link-arrow--back">
        <Icon name="arrowLeft" size={16} /> {category?.title ?? 'All projects'}
      </Link>

      <header className="page-header page-header--flush">
        <p className="eyebrow">{project.type}</p>
        <h1 className="page-title">{project.title}</h1>
        <p className="lead">{project.summary}</p>
        {(project.liveUrl || project.repoUrl) && (
          <div className="hero__actions">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                Live demo <Icon name="external" size={18} />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="github" size={18} /> Source code
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <Reveal className="detail-shot">
          <div className="code-card__bar"><span /><span /><span /></div>
          <img src={asset(project.image)} alt={`Screenshot of ${project.title}`} />
        </Reveal>
      )}

      <div className="detail-grid">
        <Reveal className="card">
          <h2 className="card__heading"><Icon name="code" /> What I did</h2>
          <ul className="checklist">
            {project.points.map((p) => (
              <li key={p}><Icon name="check" size={16} /> {p}</li>
            ))}
          </ul>
        </Reveal>

        <aside className="detail-aside">
          <Reveal delay={80} className="card metric-card">
            <strong>{project.metric.value}</strong>
            <span>{project.metric.label}</span>
          </Reveal>
          <Reveal delay={160} className="card">
            <h2 className="card__heading">Tech stack</h2>
            <ul className="tags">
              {project.stack.map((t) => (
                <li key={t}>
                  <Link to={`/projects?tech=${encodeURIComponent(t)}`} className="tag tag--link">{t}</Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </div>

      {next.slug !== project.slug && (
        <Link to={`/projects/${next.slug}`} className="card next-project">
          <span className="muted small">Next project</span>
          <span className="next-project__title">
            {next.title} <Icon name="arrowRight" />
          </span>
        </Link>
      )}
    </article>
  );
}
