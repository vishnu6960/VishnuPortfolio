import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Projects() {
  const { profile } = useProfile();
  const [params, setParams] = useSearchParams();
  const activeTech = params.get('tech') || 'All';
  const activeCat = params.get('category') || 'all';

  const techs = useMemo(() => {
    const counts = {};
    profile.projects.forEach((p) => p.stack.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
    return ['All', ...Object.keys(counts).sort((a, b) => counts[b] - counts[a])];
  }, [profile.projects]);

  const update = (key, value, empty) => {
    const next = new URLSearchParams(params);
    if (value === empty) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const matchesTech = (p) => activeTech === 'All' || p.stack.includes(activeTech);

  const groups = profile.projectCategories
    .filter((c) => activeCat === 'all' || c.id === activeCat)
    .map((c) => ({ ...c, items: profile.projects.filter((p) => p.category === c.id && matchesTech(p)) }))
    .filter((g) => g.items.length);

  const countFor = (id) => profile.projects.filter((p) => id === 'all' || p.category === id).length;

  return (
    <>
      <PageHeader eyebrow="Projects" title="Things I’ve built.">
        Enterprise SharePoint, SPFx and MERN work, plus personal web development projects with live demos.
        Filter by category or technology, or open a project for the details.
      </PageHeader>

      <section className="section container">
        <div className="tabs" role="tablist" aria-label="Project category">
          {[{ id: 'all', title: 'All projects' }, ...profile.projectCategories].map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={activeCat === c.id}
              className={`tab ${activeCat === c.id ? 'tab--active' : ''}`}
              onClick={() => update('category', c.id, 'all')}
            >
              {c.title.replace(' Projects', '')}
              <span className="tab__count">{countFor(c.id)}</span>
            </button>
          ))}
        </div>

        <div className="filters" role="toolbar" aria-label="Filter projects by technology">
          {techs.map((t) => (
            <button
              key={t}
              className={`filter ${activeTech === t ? 'filter--active' : ''}`}
              aria-pressed={activeTech === t}
              onClick={() => update('tech', t, 'All')}
            >
              {t}
            </button>
          ))}
        </div>

        {groups.length ? (
          groups.map((g) => (
            <div key={g.id} className="project-group">
              <div className="project-group__head">
                <h2 className="section__title">{g.title}</h2>
                <p className="muted">{g.description}</p>
              </div>
              <div className="grid grid-3">
                {g.items.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 90}>
                    <ProjectCard project={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="muted">No projects match these filters.</p>
        )}
      </section>
    </>
  );
}
