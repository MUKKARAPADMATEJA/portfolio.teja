import { useState } from 'react';
import { profile } from '../data/portfolio.js';
import { ArrowUpRight, CheckIcon, CopyIcon } from './Icons.jsx';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email, and message before continuing.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-grid">
          <div className="reveal">
            <span className="section-kicker mono">04 / Contact</span>
            <h2 className="contact-heading">
              Let&apos;s cut &amp; create something <em>memorable.</em>
            </h2>
            <p className="contact-text">
              {profile.locationNote} Reach out for short film edits, cinematography collaborations,
              or student creative projects.
            </p>

            <div className="email-box">
              <span className="email-address">{profile.email}</span>
              <button
                type="button"
                className={`copy-btn${copied ? ' is-copied' : ''}`}
                onClick={handleCopy}
                aria-label="Copy email address"
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="social-row">
              {profile.socials.some((social) => social.url) ? (
                profile.socials
                  .filter((social) => social.url)
                  .map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ))
              ) : (
                <p className="form-note">
                  Social links ready to add in{' '}
                  <code className="mono" style={{ textTransform: 'none', fontSize: '0.78rem' }}>
                    src/data/portfolio.js
                  </code>{' '}
                  ({profile.socials.map((s) => s.label).join(' · ')}).
                </p>
              )}
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about the short film, edit, or collaboration..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            {submitted && (
              <p className="form-status" role="status">
                Opening a pre-filled draft in your email app. If nothing opened, copy{' '}
                {profile.email} above.
              </p>
            )}

            <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
              <span>Draft email</span>
              <ArrowUpRight size={15} />
            </button>

            <p className="form-note">
              This static form opens your default email client with a pre-filled message — no data
              is stored or sent to a third party.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
