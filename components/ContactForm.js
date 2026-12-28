'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { topics } from '@/lib/content';

// Preview build: the form validates and shows what would be sent, but does not send anything yet.
// To go live, point FORM_ENDPOINT at the chosen form service.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

export default function ContactForm() {
  const params = useSearchParams();
  const initial = topics.some((t) => t.id === params.get('topic')) ? params.get('topic') : 'general';
  const [topic, setTopic] = useState(initial);
  const [status, setStatus] = useState('idle');

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!FORM_ENDPOINT) {
      setStatus('preview');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      setStatus(res.ok ? 'sent' : 'error');
      if (res.ok) form.reset();
    } catch {
      setStatus('error');
    }
  };

  const isJanazah = topic === 'janazah';

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="topic">How can we help?</label>
        <select id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
      </div>
      {isJanazah && (
        <p className="note">
          We are sorry for your loss. Share only what you are comfortable with, and we will reply as soon as we can. In a medical emergency, call 112.
        </p>
      )}
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="phone">Phone (optional)</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="language">Preferred language (optional)</label>
          <input id="language" name="language" placeholder="English, Suomi, العربية…" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required placeholder={isJanazah ? 'Tell us what you need help with.' : 'Write your message.'} />
      </div>
      <label className="checkbox">
        <input type="checkbox" name="updates" value="yes" />
        <span>Keep me updated about Karamah programs and events.</span>
      </label>
      <p className="muted" style={{ fontSize: '0.85rem', margin: 0 }}>
        By sending this form you agree to our <a className="text-link" href="/privacy">privacy policy</a>.
      </p>
      <div>
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
      <div aria-live="polite">
        {status === 'preview' && (
          <p className="form-status">This is a preview of the new website, so nothing was sent. The form will be connected before launch.</p>
        )}
        {status === 'sent' && <p className="form-status">Thank you. Your message has reached us, and we will reply soon.</p>}
        {status === 'error' && <p className="form-status">Something went wrong. Please try again in a moment.</p>}
      </div>
    </form>
  );
}
