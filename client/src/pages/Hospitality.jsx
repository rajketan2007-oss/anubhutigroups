import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bell, CheckCircle2, Sparkles, Mail } from 'lucide-react';
import { DIVISIONS_META, COMPANY_PROFILE } from '../data/company';
import { setPageSEO } from '../utils/seo';

/**
 * Anubhuti World Class Hospitality — Coming Soon Page
 *
 * NOTE ON FUTURE GALLERY SWAP:
 * When Hospitality projects are ready to launch:
 * 1. Add a `hospitality: [...]` array to `client/src/data/projects.js`.
 * 2. Update the `/hospitality` route in `client/src/App.jsx` to render
 *    `<DivisionPage division="hospitality" />` (the same reusable template).
 */
const Hospitality = () => {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const meta =
    DIVISIONS_META.find((d) => d.key === 'hospitality') || {
      name: 'Anubhuti World Class Hospitality',
      heroImage: '/images/hero/hospitality.webp',
      bannerDescription:
        'Something exceptional is on its way. Anubhuti World Class Hospitality will bring refined architectural comfort, warm dining, and signature guest service.',
    };

  useEffect(() => {
    setPageSEO({
      title: `Anubhuti World Class Hospitality – Coming Soon | ${COMPANY_PROFILE.groupName}`,
      description:
        'Anubhuti World Class Hospitality is an upcoming venture by Anubhuti Group of Companies carrying forward our legacy of quality, safety, and reliability.',
      path: '/hospitality',
    });
    window.scrollTo(0, 0);
  }, []);

  const handleNotifySubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!trimmed) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(trimmed)) {
      setErrorMsg('Please enter a valid email address (e.g. name@example.com).');
      return;
    }

    setErrorMsg('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <section
      className="hospitality-coming-soon-hero"
      aria-labelledby="hospitality-coming-soon-heading"
    >
      <img
        src={meta.heroImage}
        alt="Anubhuti World Class Hospitality luxury hotel corridor"
        className="hospitality-hero-bg"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hospitality-hero-overlay" aria-hidden="true" />

      <div className="container hospitality-hero-inner">
        <div className="hospitality-hero-card">
          <div className="hero-slide-labels" style={{ justifyContent: 'center' }}>
            <span className="badge badge-gold hero-division-badge">
              Anubhuti Hospitality Division
            </span>
            <span className="badge hero-coming-soon-badge">
              <Sparkles size={12} />
              <span>COMING SOON</span>
            </span>
          </div>

          <h1
            id="hospitality-coming-soon-heading"
            className="hospitality-hero-title"
          >
            Anubhuti World Class Hospitality –{' '}
            <span className="hero-slide-heading-accent">Coming Soon</span>
          </h1>

          <p className="hospitality-hero-tagline">
            Something exceptional is on its way. Crafted boutique suites, heritage resort retreats, and world-class guest service—crafted with the Anubhuti legacy.
          </p>

          {/* Notify Me Form (Frontend validation & confirmation) */}
          {submittedEmail ? (
            <div className="hospitality-notify-success" role="status" aria-live="polite">
              <CheckCircle2 size={20} color="#4ADE80" />
              <span>
                Thank you! We will notify <strong>{submittedEmail}</strong> when Anubhuti World Class Hospitality launches.
              </span>
            </div>
          ) : (
            <form
              onSubmit={handleNotifySubmit}
              className="hospitality-notify-form"
              noValidate
            >
              <div className="hospitality-notify-input-wrap">
                <Mail size={17} className="hospitality-notify-icon" aria-hidden="true" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter your email for launch updates"
                  aria-label="Email address for hospitality launch updates"
                  className="hospitality-notify-input"
                />
              </div>
              <button type="submit" className="btn btn-gold btn-lg hospitality-notify-btn">
                <Bell size={17} />
                <span>Notify Me</span>
              </button>
            </form>
          )}

          {errorMsg && (
            <p className="hospitality-notify-error" role="alert">
              {errorMsg}
            </p>
          )}

          <div className="hospitality-hero-actions">
            <Link to="/" className="btn btn-outline-white btn-lg">
              <ArrowLeft size={17} />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hospitality;
