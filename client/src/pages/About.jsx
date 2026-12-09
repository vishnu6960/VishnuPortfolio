import { useProfile } from '../context/ProfileContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { Icon } from '../components/Icons.jsx';

export default function About() {
  const { profile } = useProfile();

  return (
    <>
      <PageHeader eyebrow="About me" title="Full stack & SharePoint developer building end-to-end web apps, now growing into cloud and AI.">
        {profile.summary}
      </PageHeader>

      <section className="section container">
        <Reveal className="exploring">
          <div className="exploring__intro">
            <p className="eyebrow">What I’m exploring now</p>
            <h2 className="section__title">Azure &amp; AI</h2>
            <p className="muted">{profile.exploring.intro}</p>
          </div>
          <ul className="exploring__list">
            {profile.exploring.items.map((item) => (
              <li key={item.title} className="exploring__item">
                <span className="exploring__dot" aria-hidden="true" />
                <div>
                  <p className="edu__degree">{item.title}</p>
                  <p className="muted small">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="section container">
        <div className="section__head">
          <div>
            <p className="eyebrow">Toolkit</p>
            <h2 className="section__title">Technical skills</h2>
          </div>
        </div>
        <div className="grid grid-4">
          {profile.skills.map((group, i) => (
            <Reveal key={group.category} delay={(i % 4) * 70} className="card skill-card">
              <h3 className="skill-card__title">{group.category}</h3>
              <ul className="tags">
                {group.items.map((s) => (
                  <li key={s} className="tag">{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="grid grid-2">
          <Reveal className="card">
            <h2 className="card__heading"><Icon name="cap" /> Education</h2>
            <ul className="list-plain">
              {profile.education.map((e) => (
                <li key={e.degree} className="edu">
                  <div>
                    <p className="edu__degree">{e.degree}</p>
                    <p className="muted">{e.school}</p>
                  </div>
                  <span className="pill">{e.period}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="card">
            <h2 className="card__heading"><Icon name="certificate" /> Certifications</h2>
            <ul className="list-plain">
              {profile.certifications.map((c) => (
                <li key={c.title}>
                  <a href={c.url} target="_blank" rel="noreferrer" className="cert">
                    <div>
                      <p className="edu__degree">{c.title}</p>
                      <p className="muted small">{c.issuer}</p>
                    </div>
                    <Icon name="external" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="card">
            <h2 className="card__heading"><Icon name="award" /> Awards</h2>
            <ul className="list-plain">
              {profile.awards.map((a) => (
                <li key={a.title} className="award">
                  <p className="edu__degree">{a.title}</p>
                  <p className="muted small">{a.issuer}</p>
                  <p className="muted">{a.detail}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="card">
            <h2 className="card__heading"><Icon name="code" /> Coding profiles</h2>
            <div className="profile-links">
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="github" size={18} /> GitHub
              </a>
              <a href={profile.hackerrank} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="hackerrank" size={18} /> HackerRank
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="linkedin" size={18} /> LinkedIn
              </a>
            </div>
            <h2 className="card__heading card__heading--spaced"><Icon name="globe" /> Languages</h2>
            <ul className="tags">
              {profile.languages.map((l) => (
                <li key={l} className="tag">{l}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
