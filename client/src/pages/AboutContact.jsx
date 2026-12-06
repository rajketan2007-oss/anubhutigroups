import React, { useState, useEffect, useMemo } from 'react';
import {
  ShieldCheck,
  HardHat,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  User,
  Clock,
  CheckCircle2,
  Award,
  TrendingUp,
  Handshake,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { useModal } from '../context/ModalContext';
import { setPageSEO } from '../utils/seo';
import {
  COMPANY_PROFILE,
  COMPANY_CONTACT,
  MILESTONES,
  TURNOVER_DATA,
  CUMULATIVE_TURNOVER_CR,
  LEADERSHIP_PARTNER,
  TECHNICAL_TEAM,
  FULL_TEAM,
  CONSTRUCTION_PROJECTS,
  CORE_CLIENTS,
  SPECIALIST_PARTNERS,
  ASSOCIATES,
  PROJECT_STATS,
  getYearsOfExperience,
  buildWhatsAppUrl,
} from '../data/company';

const getInitials = (name = '') =>
  name
    .replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const TeamAvatar = ({ member }) => {
  const [failed, setFailed] = useState(false);

  if (member.photo && !failed) {
    return (
      <img
        src={member.photo}
        alt={`${member.name} — ${member.designation}`}
        loading="lazy"
        decoding="async"
        className="team-avatar-img"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="team-avatar-fallback" aria-hidden="true">
      <span>{getInitials(member.name)}</span>
    </div>
  );
};

const AboutContact = () => {
  const { openQuoteModal } = useModal();
  const [showAllTeam, setShowAllTeam] = useState(false);
  const [activeMapOfficeId, setActiveMapOfficeId] = useState(
    COMPANY_CONTACT.offices[0]?.id || 'registered'
  );

  const yearsExp = getYearsOfExperience();

  useEffect(() => {
    setPageSEO({
      title: `About Us & Contact | ${COMPANY_PROFILE.groupName}`,
      description: `${COMPANY_PROFILE.groupName} (Est. ${COMPANY_PROFILE.establishedYear}) — 5-year turnover, engineering team, quality & safety policies, and Durgapur & Kolkata offices.`,
      path: '/about-contact',
    });

    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const topLandmarkProjects = useMemo(
    () =>
      [...CONSTRUCTION_PROJECTS]
        .sort((a, b) => (b.valueNumCr || 0) - (a.valueNumCr || 0))
        .slice(0, 6),
    []
  );

  const maxTurnoverCr = useMemo(
    () => Math.max(...TURNOVER_DATA.map((d) => d.amountCr), 80),
    []
  );

  const visibleTeam = useMemo(() => {
    if (showAllTeam) return FULL_TEAM;
    return [LEADERSHIP_PARTNER, ...TECHNICAL_TEAM.slice(0, 5)];
  }, [showAllTeam]);

  const activeMapOffice =
    COMPANY_CONTACT.offices.find((o) => o.id === activeMapOfficeId) ||
    COMPANY_CONTACT.offices[0];

  return (
    <div className="about-contact-page">
      {/* 1. Hero */}
      <PageHero
        badge={`Established ${COMPANY_PROFILE.establishedYear} • ${yearsExp}+ Years`}
        badgeClass="badge-gold"
        title="Our Heritage & Offices"
        subtitle={`${COMPANY_PROFILE.tagline} — Civil, Mechanical, Electrical & Structural Construction Across West Bengal & India.`}
        bgImage="/images/construction/commercial-glass-facade-tower.jpg"
        breadcrumbs={[{ name: 'About & Contact', path: null }]}
      />

      {/* 2. Company Story */}
      <section className="section section-white" id="story">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <span className="badge badge-gold" style={{ marginBottom: '0.85rem' }}>
                Company Profile
              </span>
              <h2
                className="section-heading"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)', color: 'var(--primary)', marginBottom: '1.15rem' }}
              >
                {COMPANY_PROFILE.groupName} — Delivering Engineering Reliability Since{' '}
                {COMPANY_PROFILE.establishedYear}
              </h2>
              <p style={{ color: 'var(--text)', lineHeight: 1.78, marginBottom: '1rem' }}>
                {COMPANY_PROFILE.aboutStory}
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.75, marginBottom: 0 }}>
                {COMPANY_PROFILE.turnkeyCapability}
              </p>
            </div>

            <div className="construction-intro-stats-grid">
              <div className="card intro-stat-card">
                <div className="intro-stat-val">{COMPANY_PROFILE.establishedYear}</div>
                <div className="intro-stat-lbl">Year Founded ({yearsExp}+ Years)</div>
              </div>
              <div className="card intro-stat-card">
                <div className="intro-stat-val">₹{CUMULATIVE_TURNOVER_CR.toFixed(2)} Cr</div>
                <div className="intro-stat-lbl">Cumulative Turnover (Last 5 FYs)</div>
              </div>
              <div className="card intro-stat-card">
                <div className="intro-stat-val">
                  {PROJECT_STATS.completedCount} + {PROJECT_STATS.ongoingCount}
                </div>
                <div className="intro-stat-lbl">Completed &amp; Ongoing Projects</div>
              </div>
              <div className="card intro-stat-card">
                <div className="intro-stat-val">{FULL_TEAM.length}</div>
                <div className="intro-stat-lbl">Leadership &amp; Technical Team</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Milestones Timeline */}
      <section className="section section-tinted" id="milestones">
        <div className="container">
          <SectionHeading
            badge="Journey Since 2002"
            title="Verified Corporate Milestones"
            subtitle="Chronological track record of institutional campuses, banking towers, township plazas, and defence housing deliveries."
          />

          <div className="milestones-timeline-grid">
            {MILESTONES.map((item) => (
              <div key={`${item.year}-${item.title}`} className="card milestone-card">
                <span className="milestone-year-badge">{item.year}</span>
                <h3 className="milestone-title">{item.title}</h3>
                <p className="milestone-desc">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Landmark Achievements & 5-FY Turnover Bar Chart */}
      <section className="section section-white" id="turnover">
        <div className="container">
          <SectionHeading
            badge="Scale & Financial Track Record"
            title="Gross Turnover (5 FYs) &amp; Landmark Projects"
            subtitle={`Cumulative gross turnover of ₹${CUMULATIVE_TURNOVER_CR.toFixed(
              2
            )} Crore across FY 2021–22 to FY 2025–26, anchored by recurring PSU and government mandates.`}
          />

          <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'stretch' }}>
            {/* 5-FY Bar Chart */}
            <div className="card turnover-chart-card">
              <div className="turnover-chart-header">
                <div>
                  <span className="badge badge-gold" style={{ marginBottom: '0.4rem' }}>
                    <TrendingUp size={12} /> 5-Year Financial Performance
                  </span>
                  <h3 style={{ color: 'var(--primary)', fontSize: '1.35rem', margin: 0 }}>
                    Annual Gross Turnover (₹ Crore)
                  </h3>
                </div>
                <div className="turnover-total-pill">
                  <span>5-FY Total</span>
                  <strong>₹{CUMULATIVE_TURNOVER_CR.toFixed(2)} Cr</strong>
                </div>
              </div>

              <div className="turnover-bars-wrap" role="img" aria-label="Gross turnover bar chart from FY 2021-22 to FY 2025-26">
                {TURNOVER_DATA.map((row) => {
                  const pct = Math.max(12, Math.round((row.amountCr / maxTurnoverCr) * 100));
                  return (
                    <div key={row.fy} className="turnover-bar-col">
                      <span className="turnover-bar-value">₹{row.amountCr.toFixed(2)} Cr</span>
                      <div className="turnover-bar-track">
                        <div
                          className="turnover-bar-fill"
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <span className="turnover-bar-fy">{row.fy}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Landmark Achievements by Value + Prominent PSU Clients */}
            <div className="card landmark-achievements-card">
              <div style={{ marginBottom: '1rem' }}>
                <span className="badge badge-construction" style={{ marginBottom: '0.4rem' }}>
                  <Award size={12} /> Landmark Contracts
                </span>
                <h3 style={{ color: 'var(--primary)', fontSize: '1.35rem', margin: 0 }}>
                  Major Projects &amp; Key PSU Authorities
                </h3>
              </div>

              <div className="landmark-list">
                {topLandmarkProjects.map((p) => (
                  <div key={p.id} className="landmark-row">
                    <div>
                      <div className="landmark-row-title">{p.title}</div>
                      <div className="landmark-row-meta">
                        {p.client} • {p.location}
                      </div>
                    </div>
                    <span className="landmark-row-val">{p.valueShort}</span>
                  </div>
                ))}
              </div>

              <div className="landmark-clients-note">
                <strong>Prominent Clients:</strong>{' '}
                {CORE_CLIENTS.map((c) => c.name).join(' • ')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Leadership & Technical Team (with /images/team/<slug>.jpg & Show All toggle) */}
      <section className="section section-tinted" id="leadership">
        <div className="container" id="team">
          <SectionHeading
            badge="Engineering Leadership"
            title="Our Leadership &amp; Technical Team"
            subtitle="Led by Partner Mr. Soumen Mazumder alongside 18 qualified civil, electrical, and health & safety engineering professionals."
          />

          <div className="team-cards-grid">
            {visibleTeam.map((member) => {
              const isLeader = member.category === 'Leadership' || member.category === 'Management';
              return (
                <div
                  key={member.id}
                  className={`card team-member-card ${
                    member.category === 'Leadership' ? 'team-member-partner' : ''
                  }`}
                >
                  <div className="team-avatar-wrap">
                    <TeamAvatar member={member} />
                  </div>
                  <div className="team-member-info">
                    <span
                      className={`badge ${
                        isLeader ? 'badge-gold' : 'badge-construction'
                      }`}
                      style={{ marginBottom: '0.45rem' }}
                    >
                      {member.designation}
                    </span>
                    <h3 className="team-member-name">{member.name}</h3>
                    {member.qualification && (
                      <div className="team-member-qual">{member.qualification}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button
              type="button"
              className="btn btn-outline-primary btn-lg"
              onClick={() => setShowAllTeam((prev) => !prev)}
            >
              {showAllTeam ? (
                <>
                  <ChevronUp size={18} />
                  <span>Show Leadership &amp; Project Management (6)</span>
                </>
              ) : (
                <>
                  <ChevronDown size={18} />
                  <span>Show All {FULL_TEAM.length} Team Members</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 6. Quality & Safety, Specialist Partners & Associates */}
      <section className="section section-white" id="commitments">
        <div className="container">
          <SectionHeading
            badge="Standards & Partners"
            title="Quality &amp; Safety Commitments and Partners"
            subtitle="Rigorous site safety, quality control, domain specialist partners, and 33 material & engineering brand associates."
          />

          <div className="grid-2" style={{ gap: '2rem', marginBottom: '3rem' }}>
            <div className="card policy-card">
              <div className="policy-card-header">
                <div className="pillar-icon-wrap">
                  <ShieldCheck size={24} color="var(--primary)" />
                </div>
                <h3>Quality Policy</h3>
              </div>
              <p>{COMPANY_PROFILE.qualityPolicy}</p>
            </div>

            <div className="card policy-card">
              <div className="policy-card-header">
                <div className="pillar-icon-wrap">
                  <HardHat size={24} color="var(--primary)" />
                </div>
                <h3>Health &amp; Safety Policy</h3>
              </div>
              <p>{COMPANY_PROFILE.healthAndSafetyPolicy}</p>
            </div>
          </div>

          <div className="specialist-partners-grid" style={{ marginBottom: '2.5rem' }}>
            {SPECIALIST_PARTNERS.map((sp) => (
              <div key={sp.role} className="card specialist-partner-card">
                <div className="specialist-role">
                  <Handshake size={14} color="var(--accent)" />
                  <span>{sp.role}</span>
                </div>
                <div className="specialist-name">{sp.partner}</div>
              </div>
            ))}
          </div>

          <h3 className="subsection-title">
            Associate &amp; Brand Partners ({PROJECT_STATS.associatesCount})
          </h3>
          <div className="associates-chip-grid">
            {ASSOCIATES.map((brand) => (
              <div key={brand} className="associate-chip">
                <CheckCircle2 size={14} color="var(--accent)" />
                <span>{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Section: 3 Office Cards + Tabbed Maps + WhatsApp + Business Hours + Form */}
      <section className="section section-tinted" id="contact">
        <div className="container">
          <SectionHeading
            badge="Get In Touch"
            title="Our Three Offices &amp; Direct Enquiry Desk"
            subtitle="Reach our Registered, Correspondence, or Kolkata offices via phone, email, WhatsApp, or submit an online project enquiry."
          />

          {/* Three Office Cards */}
          <div className="grid-3" style={{ gap: '1.5rem', marginBottom: '3rem' }}>
            {COMPANY_CONTACT.offices.map((office) => (
              <div key={office.id} className="card office-detail-card">
                <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>
                  {office.label}
                </span>

                <div className="office-detail-row">
                  <MapPin size={16} color="var(--accent)" />
                  <span>{office.address}</span>
                </div>

                {office.contactPerson && (
                  <div className="office-detail-row">
                    <User size={16} color="var(--accent)" />
                    <span>
                      <strong>Contact:</strong> {office.contactPerson}
                    </span>
                  </div>
                )}

                <div className="office-detail-row">
                  <Phone size={16} color="var(--accent)" />
                  <span>
                    {office.phones.map((ph, idx) => (
                      <React.Fragment key={ph.href}>
                        {idx > 0 && ' / '}
                        <a href={ph.href} className="office-inline-link">
                          {ph.display}
                        </a>
                      </React.Fragment>
                    ))}
                  </span>
                </div>

                <div className="office-detail-row">
                  <Mail size={16} color="var(--accent)" />
                  <span>
                    {office.emails.map((em, idx) => (
                      <React.Fragment key={em.href}>
                        {idx > 0 && <br />}
                        <a href={em.href} className="office-inline-link">
                          {em.display}
                        </a>
                      </React.Fragment>
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
            {/* Left Column: Business Hours [PLACEHOLDER], WhatsApp CTA & Tabbed Google Maps */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ padding: '1.5rem' }}>
                <div className="office-detail-row" style={{ marginBottom: '0.65rem' }}>
                  <Clock size={18} color="var(--accent)" />
                  <strong>Business Hours</strong>
                </div>
                <p style={{ margin: '0 0 0.45rem', color: 'var(--primary)', fontWeight: 600, fontSize: '0.95rem' }}>
                  {COMPANY_CONTACT.businessHours.summary}
                </p>
                <p style={{ margin: '0 0 1.25rem', color: 'var(--muted)', fontSize: '0.88rem' }}>
                  {COMPANY_CONTACT.businessHours.detail}
                </p>

                <div className="office-quick-ctas">
                  <a
                    href={buildWhatsAppUrl('Hello Anubhuti Group, I would like to discuss an enquiry.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp-solid btn-lg"
                  >
                    <MessageCircle size={18} />
                    <span>Chat with us ({COMPANY_CONTACT.whatsappDisplay})</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-gold btn-lg"
                    onClick={() => openQuoteModal('Construction')}
                  >
                    <span>Get a Quote</span>
                  </button>
                </div>
              </div>

              {/* Tabbed Google Map */}
              <div className="card map-tabs-card">
                <div className="map-tabs-bar" role="tablist" aria-label="Select office map">
                  {COMPANY_CONTACT.offices.map((office) => (
                    <button
                      key={office.id}
                      type="button"
                      role="tab"
                      aria-selected={activeMapOffice?.id === office.id}
                      className={`map-tab-btn ${
                        activeMapOffice?.id === office.id ? 'active' : ''
                      }`}
                      onClick={() => setActiveMapOfficeId(office.id)}
                    >
                      {office.shortCity}
                    </button>
                  ))}
                </div>

                {activeMapOffice && (
                  <div className="map-embed-wrap">
                    <iframe
                      title={`${activeMapOffice.label} Map`}
                      src={activeMapOffice.mapEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="map-embed-iframe"
                    />
                    <div className="map-embed-caption">
                      <span>{activeMapOffice.address}</span>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          activeMapOffice.mapQuery
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="office-inline-link"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}
                      >
                        <span>Open Map</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <ContactForm
              defaultDivision="Construction"
              source="About & Contact Page Form"
              title="Send an Enquiry"
              subtitle="Select your division (Construction, Realtor, Interiors, or Other) and submit your project requirements."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutContact;
