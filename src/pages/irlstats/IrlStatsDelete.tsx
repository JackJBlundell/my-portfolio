import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';
import {
  IRL_STATS_CONTACT_EMAIL,
  IRL_STATS_DELETE_PATH,
  IRL_STATS_LOGO,
  IRL_STATS_PRIVACY_PATH,
} from '../../data/irlstats';
import { IRL_STATS_DELETE_FORM_URL } from '../../utils/formEndpoint';
import IrlStatsLayout from './IrlStatsLayout';

type Status = 'idle' | 'sending' | 'sent' | 'error';

// The web account-deletion page Google Play requires: request deletion without the app.
// Sends to backend/irlstats-delete, which emails Jack and asks the requester to reply to confirm.
const IrlStatsDelete: React.FC = () => {
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot: hidden from people, filled in by bots
  const [status, setStatus] = useState<Status>('idle');
  const [sentTo, setSentTo] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      if (!IRL_STATS_DELETE_FORM_URL) {
        throw new Error('REACT_APP_IRL_STATS_DELETE_FORM_URL is not set');
      }
      const response = await fetch(IRL_STATS_DELETE_FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), website }),
      });
      if (!response.ok) {
        throw new Error(`Deletion form responded ${response.status}`);
      }
      setSentTo(email.trim());
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <IrlStatsLayout title="Delete your account">
      <SEO
        title="Delete your IRL Stats account"
        description="Request deletion of your IRL Stats account and all of its data."
        url={IRL_STATS_DELETE_PATH}
        image={IRL_STATS_LOGO}
        imageAlt="IRL Stats app icon"
        imageWidth={512}
        imageHeight={512}
      />

      <section className="irl-summary irl-tip">
        <h2>Still have the app?</h2>
        <p>
          You can delete your account instantly yourself: open IRL Stats, tap your name, then{' '}
          <strong>Delete account</strong>.
        </p>
      </section>

      {status === 'sent' ? (
        <div className="irl-card" role="status">
          <h2>Check your inbox</h2>
          <p>
            We’ve sent an email to <strong>{sentTo}</strong>. <strong>Reply to it to confirm</strong>{' '}
            and we’ll delete your account within 30 days and let you know when it’s done.
          </p>
          <p className="irl-muted">
            Can’t see it? Check your spam folder, or email{' '}
            <a href={`mailto:${IRL_STATS_CONTACT_EMAIL}`}>{IRL_STATS_CONTACT_EMAIL}</a>.
          </p>
        </div>
      ) : (
        <form className="irl-card" onSubmit={handleSubmit}>
          <h2>Request deletion</h2>
          <p>
            Enter the email address you signed up with. We’ll email you to confirm the request
            comes from you, then permanently delete:
          </p>
          <ul>
            <li>your account and login</li>
            <li>your levels and progress</li>
            <li>your workout history</li>
            <li>your saved workout times and places</li>
          </ul>
          <p className="irl-muted">
            Nothing is kept afterwards. Your profile photo was only ever stored on your phone, and is
            removed when you uninstall the app.
          </p>

          <label htmlFor="irl-email" className="irl-label">
            Email address
          </label>
          <input
            id="irl-email"
            className="irl-input"
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === 'sending'}
          />
          <input
            type="text"
            name="website"
            className="form-honeypot"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />

          {status === 'error' && (
            <p className="irl-error" role="alert">
              Couldn’t send your request. Please try again, or email{' '}
              <a href={`mailto:${IRL_STATS_CONTACT_EMAIL}`}>{IRL_STATS_CONTACT_EMAIL}</a>.
            </p>
          )}

          <button type="submit" className="irl-button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Request account deletion'}
          </button>
        </form>
      )}

      <p className="irl-muted irl-small">
        See our <Link to={IRL_STATS_PRIVACY_PATH}>privacy policy</Link> for what IRL Stats stores and
        why.
      </p>
    </IrlStatsLayout>
  );
};

export default IrlStatsDelete;
