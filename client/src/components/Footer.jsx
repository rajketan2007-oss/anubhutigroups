import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck, Lock, User } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import {
  COMPANY_CONTACT,
  COMPANY_PROFILE,
  DIVISIONS_META,
  getYearsOfExperience,
} from '../data/company';

const Footer = () => {
  const { openQuoteModal } = useModal();
  const activeSocials = COMPANY_CONTACT.socialLinks.filter((s) => Boolean(s.url));
  const yearsExp = getYearsOfExperience();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Col & 3 Official Offices */}
          <div className="footer-col">
            <div className="brand-logo" style={{ marginBottom: '1.15rem' }}>
              <div className="brand-symbol" style={{ borderColor: 'rgba(184, 147, 90, 0.6)' }}>
                A
              </div>
              <div className="brand-text">
                <span className="brand-title" style={{ color: 'var(--white)' }}>
                  ANUBHUTI GROUP
                </span>
                <span className="brand-subtitle">
                  WE ASSURE QUALITY, SAFETY &amp; RELIABILITY
                </span>
              </div>
            </div>
            <p style={{ color: '#BAC7C1', fontSize: '0.9rem', maxWidth: '400px', lineHeight: 1.6 }}>
              {COMPANY_PROFILE.groupName} ({COMPANY_PROFILE.constructionName}, Est.{' '}
              {COMPANY_PROFILE.establishedYear} — {yearsExp}+ years) is a Civil, Mechanical, Electrical
              &amp; Structural construction firm delivering across West Bengal &amp; India.
            </p>

            <div className="footer-offices-list">
              {COMPANY_CONTACT.offices.map((office) => (
                <div key={office.id} className="footer-office-item">
                  <div className="footer-office-title">
                    <MapPin size={13} color="var(--accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>
                      <strong>{office.label}:</strong> {office.address}
                    </span>
                  </div>
                  <div className="footer-office-meta">
                    {office.contactPerson && (
                      <span className="footer-office-contact">
                        <User size={12} color="var(--accent)" />
                        <span>{office.contactPerson}</span>
                      </span>
                    )}
                    <span className="footer-office-links">
                      <Phone size={12} color="var(--accent)" />
                      {office.phones.map((ph, idx) => (
                        <React.Fragment key={ph.href}>
                          {idx > 0 && ' / '}
                          <a href={ph.href}>{ph.display}</a>
                        </React.Fragment>
                      ))}
                    </span>
                    <span className="footer-office-links">
                      <Mail size={12} color="var(--accent)" />
                      {office.emails.map((em, idx) => (
                        <React.Fragment key={em.href}>
                          {idx > 0 && ', '}
                          <a href={em.href}>{em.display}</a>
                        </React.Fragment>
                      ))}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {activeSocials.length > 0 && (
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                {activeSocials.map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--accent)', fontSize: '0.84rem', fontWeight: 600 }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Division Links */}
          <div className="footer-col">
            <h4>Business Divisions</h4>
            <div className="footer-links">
              {DIVISIONS_META.map((div) => (
                <Link key={div.key} to={div.path}>
                  {div.name} {div.comingSoon ? '(Coming Soon)' : ''}
                </Link>
              ))}
              <Link to="/construction#services">• 13 Construction Services</Link>
              <Link to="/construction#projects">• Ongoing &amp; Completed Projects</Link>
              <Link to="/construction#machinery">• Own Machinery Fleet</Link>
              <Link to="/about-contact#team">• Engineering &amp; Project Team</Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Corporate Info</h4>
            <div className="footer-links">
              <Link to="/about-contact">About Anubhuti Group</Link>
              <Link to="/about-contact#story">Established {COMPANY_PROFILE.establishedYear}</Link>
              <Link to="/about-contact#milestones">Company Milestones</Link>
              <Link to="/about-contact#turnover">5-Year Turnover Performance</Link>
              <Link to="/about-contact#team">Leadership &amp; Team</Link>
              <Link to="/about-contact#contact">All 3 Office Locations</Link>
              <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Lock size={12} color="var(--accent)" /> Admin Portal
              </Link>
            </div>
          </div>

          {/* Priority Callback / Action */}
          <div className="footer-col">
            <h4>Priority Consultation</h4>
            <p style={{ color: '#BAC7C1', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              Connect with our Durgapur or Kolkata teams for civil construction tenders, project enquiries, or consultations.
            </p>
            <button
              type="button"
              className="btn btn-gold btn-lg"
              style={{ width: '100%' }}
              onClick={() => openQuoteModal('Construction')}
            >
              <span>Get a Quote</span>
              <ArrowRight size={16} />
            </button>
            <div style={{ marginTop: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontSize: '0.82rem' }}>
              <ShieldCheck size={16} />
              <span>{COMPANY_PROFILE.tagline}</span>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_PROFILE.groupName}. All Rights Reserved.
          </div>
          <div className="footer-bottom-links">
            <Link to="/about-contact">About Us</Link>
            <Link to="/about-contact#contact">Contact</Link>
            <a href="/sitemap.xml" target="_blank" rel="noreferrer">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
