import { Link } from 'react-router-dom';
import { Icon } from './Icons.jsx';
import { asset } from '../utils.js';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="card project-card">
      {project.image ? (
        <div className="project-card__media">
          <img src={asset(project.image)} alt={`Screenshot of ${project.title}`} loading="lazy" />
          {project.liveUrl && <span className="project-card__live">Live demo</span>}
        </div>
      ) : (
        <div className="project-card__media project-card__media--brand" aria-hidden="true">
          <span>{project.shortTitle}</span>
        </div>
      )}
      <div className="project-card__top">
        <span className={`project-card__badge project-card__badge--${project.category}`}>
          {project.category === 'personal' ? 'Personal' : 'Professional'}
        </span>
        <span className="muted small">{project.type}</span>
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="muted">{project.summary}</p>
      <div className="project-card__metric">
        <strong>{project.metric.value}</strong>
        <span>{project.metric.label}</span>
      </div>
      <ul className="tags">
        {project.stack.slice(0, 4).map((t) => (
          <li key={t} className="tag">{t}</li>
        ))}
        {project.stack.length > 4 && <li className="tag tag--more">+{project.stack.length - 4}</li>}
      </ul>
      <span className="project-card__cta">
        View details <Icon name="arrowRight" size={16} />
      </span>
    </Link>
  );
}
