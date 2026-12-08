import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bell, CheckCircle2, Sparkles, Mail, Images } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectDetailModal from '../components/ProjectDetailModal';
import {
  DIVISIONS_META,
  HOSPITALITY_PREVIEW,
  COMPANY_PROFILE,
} from '../data/company';
import { setPageSEO } from '../utils/seo';

/**
 * Anubhuti World Class Hospitality — Coming Soon & Architectural Preview Page
 */
const Hospitality = () => {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [selectedPreview, setSelectedPreview] = useState(null);

  const meta =
    DIVISIONS_META.find((d) => d.key === 'hospitality') || {
      name: 'Anubhuti World Class Hospitality',
      heroImage: '/images/hospitality/heritage-resort-courtyard-night.jpg',
      tagline:
        'An upcoming hospitality venture carrying forward the Anubhuti commitment to quality, safety, and reliability.',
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
    <div className="hospitality-page">
      <section
        className="hospitality-coming-soon-hero"
        aria-labelledby="hospitality-coming-soon-heading"
      >
        <img
          src={meta.heroImage}
          alt="Anubhuti World Class Hospitality heritage resort courtyard"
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
              Something exceptional is on its way. Boutique resort architecture, serene landscaped courtyards, and signature guest hospitality—crafted with the Anubhuti legacy.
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

      {/* Architectural Preview Showcase */}
      <section className="section section-white" id="preview">
        <div className="container">
          <SectionHeading
            badge="First Look"
            title="Upcoming Hospitality Visuals"
            subtitle="Preview the boutique architectural facade, landscaped courtyard gardens, and poolside resort estate planned under Anubhuti World Class Hospitality."
          />

          <div className="grid-2" style={{ gap: '2rem' }}>
            {HOSPITALITY_PREVIEW.map((item) => (
              <article
                key={item.id}
                className="card division-project-card"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedPreview(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPreview(item);
                  }
                }}
                aria-label={`View full visual for ${item.title}`}
              >
                <div className="division-card-media" style={{ height: 'clamp(240px, 32vw, 340px)' }}>
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="division-card-img"
                  />
                  <span className="badge badge-gold division-card-status">
                    {item.statusLabel}
                  </span>
                  <span className="division-card-gallery-count">
                    <Images size={13} />
                    <span>{item.images.length}</span>
                  </span>
                </div>

                <div className="card-body division-card-body">
                  <h3 className="division-card-title">{item.title}</h3>
                  <p className="division-card-desc">{item.description}</p>
                  <div className="division-card-footer">
                    <span className="division-card-link">
                      <span>View Full Visual</span>
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectDetailModal
        project={selectedPreview}
        onClose={() => setSelectedPreview(null)}
      />
    </div>
  );
};

export default Hospitality;
