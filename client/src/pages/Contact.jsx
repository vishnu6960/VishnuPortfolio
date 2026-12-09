import { useState } from 'react';
import { useProfile } from '../context/ProfileContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { Icon } from '../components/Icons.jsx';
import { CONTACT_URL } from '../utils.js';

const EMPTY = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

export default function Contact() {
  const { profile } = useProfile();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus({ state: 'sending', text: '' });
    try {
      const res = await fetch(CONTACT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // _subject/_template are used by FormSubmit on GitHub Pages; the Express API ignores them.
        body: JSON.stringify({
          ...values,
          _subject: 'Portfolio: ' + (values.subject || 'New message'),
          _template: 'table',
          _replyto: values.email
        })
      });
      const data = await res.json().catch(() => ({}));
      const sent = res.ok && (data.ok === true || data.success === true || data.success === 'true');
      if (!sent) {
        setErrors(data.errors || {});
        setStatus({
          state: 'error',
          text: data.errors?.form || (data.errors ? 'Please fix the highlighted fields.' : `Sorry, the message couldn’t be sent. Please email me at ${profile.email}.`)
        });
        return;
      }
      setValues(EMPTY);
      setStatus({ state: 'success', text: 'Thanks! Your message has been sent. I’ll get back to you soon.' });
    } catch {
      setStatus({ state: 'error', text: 'Network error. Please email me directly instead.' });
    }
  };

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'field--error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {props.textarea ? (
        <textarea id={name} name={name} rows={6} value={values[name]} onChange={onChange}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined} />
      ) : (
        <input id={name} name={name} type={props.type || 'text'} value={values[name]} onChange={onChange}
          autoComplete={props.autoComplete} aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-err` : undefined} />
      )}
      {errors[name] && <p id={`${name}-err`} className="field__error">{errors[name]}</p>}
    </div>
  );

  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s build something together.">
        Whether it’s a role, a project or just a question about JavaScript, React, Node.js or SharePoint — my inbox is open.
      </PageHeader>

      <section className="section container contact-grid">
        <div className="contact-info">
          <a href={`mailto:${profile.email}`} className="card contact-item">
            <Icon name="mail" />
            <div><span className="muted small">Email</span><p>{profile.email}</p></div>
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="card contact-item">
            <Icon name="phone" />
            <div><span className="muted small">Phone</span><p>{profile.phone}</p></div>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="card contact-item">
            <Icon name="linkedin" />
            <div><span className="muted small">LinkedIn</span><p>vishnuvardhan-narugondla</p></div>
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="card contact-item">
            <Icon name="github" />
            <div><span className="muted small">GitHub</span><p>vishnu6960</p></div>
          </a>
          <div className="card contact-item">
            <Icon name="pin" />
            <div><span className="muted small">Location</span><p>{profile.location}</p></div>
          </div>
        </div>

        <form className="card contact-form" onSubmit={onSubmit} noValidate>
          <div className="form-row">
            {field('name', 'Name', { autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          </div>
          {field('subject', 'Subject (optional)')}
          {field('message', 'Message', { textarea: true })}

          {status.text && (
            <p className={`form-status form-status--${status.state}`} role="status">{status.text}</p>
          )}
          <button type="submit" className="btn btn-primary" disabled={status.state === 'sending'}>
            {status.state === 'sending' ? 'Sending…' : <>Send message <Icon name="arrowRight" size={18} /></>}
          </button>
        </form>
      </section>
    </>
  );
}
