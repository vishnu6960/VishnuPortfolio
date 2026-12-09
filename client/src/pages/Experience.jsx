import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { Icon } from '../components/Icons.jsx';

export default function Experience() {
  const { profile } = useProfile();

  return (
    <>
      <PageHeader eyebrow="Experience" title="Where I’ve worked.">
        Two years building full stack web applications and SharePoint / SPFx solutions with React, TypeScript and Node.js — from requirement calls with clients to production deployment.
      </PageHeader>

      <section className="section container">
        <ol className="timeline">
          {profile.experience.map((job, i) => (
            <Reveal as="li" key={job.company} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <div className="card">
                <div className="job__head">
                  <div>
                    <h2 className="job__role">{job.role}</h2>
                    <p className="job__company">{job.company}</p>
                  </div>
                  <div className="job__meta">
                    <span className="pill">{job.period}</span>
                    <span className="muted small"><Icon name="pin" size={14} /> {job.location}</span>
                  </div>
                </div>
                <ul className="checklist">
                  {job.points.map((p) => (
                    <li key={p}><Icon name="check" size={16} /> {p}</li>
                  ))}
                </ul>

                {i === 0 && (
                  <>
                    <h3 className="job__subhead">Projects delivered</h3>
                    <div className="grid grid-3 job__projects">
                      {profile.projects.filter((p) => p.category === 'professional').map((p) => (
                        <Link key={p.slug} to={`/projects/${p.slug}`} className="mini-project">
                          <strong>{p.shortTitle}</strong>
                          <span className="muted small">{p.title}</span>
                          <span className="mini-project__metric">{p.metric.value} {p.metric.label}</span>
                        </Link>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
