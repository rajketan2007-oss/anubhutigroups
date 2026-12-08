import React, { useState, useEffect, useMemo } from 'react';
import {
  Sofa,
  UtensilsCrossed,
  Lightbulb,
  Armchair,
  KeyRound,
  PaintRoller,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  ImageOff,
  Images,
  Calendar,
  User,
  Handshake,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ClientsSection from '../components/ClientsSection';
import ProjectDetailModal from '../components/ProjectDetailModal';
import ContactForm from '../components/ContactForm';
import { useModal } from '../context/ModalContext';
import { setPageSEO } from '../utils/seo';
import {
  COMPANY_PROFILE,
  COMPANY_CONTACT,
  INTERIOR_SERVICES,
  INTERIOR_PROJECTS,
  INTERIOR_CLIENTS,
  INTERIOR_PARTNER_CONFIRMED,
  INTERIOR_PARTNER_NOTE,
  buildWhatsAppUrl,
} from '../data/company';

const INTERIOR_ICONS = {
  Sofa,
  UtensilsCrossed,
  Lightbulb,
  Armchair,
  KeyRound,
  PaintRoller,
};

const TABS = [
  { key: 'All', label: 'All Projects' },
  { key: 'Completed', label: 'Completed' },
  { key: 'Ongoing', label: 'Ongoing' },
];

const Interiors = () => {
  const { openQuoteModal } = useModal();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    setPageSEO({
      title: `Anubhuti Interiors | Turnkey Interior Design | ${COMPANY_PROFILE.groupName}`,
      description:
        'Anubhuti Interiors — residential & commercial interiors, modular kitchens & wardrobes, false ceiling & lighting, custom furniture, turnkey fit-out, and renovation.',
      path: '/interiors',
    });
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeTab === 'All') return INTERIOR_PROJECTS;
    return INTERIOR_PROJECTS.filter(
      (p) => (p.status || '').toLowerCase() === activeTab.toLowerCase()
    );
  }, [activeTab]);

  const registeredOffice = COMPANY_CONTACT.offices.find((o) => o.id === 'registered');
  const kolkataOffice = COMPANY_CONTACT.offices.find((o) => o.id === 'kolkata');
  const displayOffices = [registeredOffice, kolkataOffice].filter(Boolean);

  return (
    <div className="interiors-page">
      {/* 1. Top Banner */}
      <PageHero
        badge="Interiors Division"
        badgeClass="badge-interiors"
        title="Anubhuti Interiors"
        subtitle="Residential & commercial interiors, modular kitchens & wardrobes, false ceiling & lighting, custom furniture, turnkey fit-out, and renovation."
        bgImage="/images/interiors/completed/institutional-reception-1.webp"
        breadcrumbs={[{ name: 'Anubhuti Interiors', path: null }]}
      />

      {/* 2. Interior Services Grid */}
      <section className="section section-white" id="services">
        <div className="container">
          <SectionHeading
            badge="Interior Capabilities"
            title="Interior Design &amp; Fit-Out Services"
            subtitle="Turnkey architectural interiors, custom millwork, acoustic halls, modular joinery, and executive workplace execution."
          />

          <div className="grid-3">
            {INTERIOR_SERVICES.map((svc) => {
              const IconComp = INTERIOR_ICONS[svc.iconName] || Sofa;
              return (
                <div key={svc.id} className="card pillar-card">
                  <div className="pillar-icon-wrap">
                    <IconComp size={24} color="var(--primary)" />
                  </div>
                  <h3 className="pillar-title">{svc.title}</h3>
                  <p className="pillar-desc">{svc.description}</p>
                </div>
              );
            })}
          </div>

          {/* Partner note displayed ONLY when confirmed in company.js */}
          {INTERIOR_PARTNER_CONFIRMED && (
            <div className="card specialist-partner-card" style={{ marginTop: '2rem', maxWidth: '460px', marginInline: 'auto', textAlign: 'center' }}>
              <div className="specialist-role" style={{ justifyContent: 'center' }}>
                <Handshake size={14} color="var(--accent)" />
                <span>{INTERIOR_PARTNER_NOTE.role}</span>
              </div>
              <div className="specialist-name">{INTERIOR_PARTNER_NOTE.partnerName}</div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Completed & Ongoing Tabs Gallery */}
      <section className="section section-tinted" id="projects">
        <div className="container">
          <SectionHeading
            badge="Portfolio Gallery"
            title="Completed &amp; Ongoing Interior Works"
            subtitle="Filter between Completed and Ongoing interior fit-out projects sourced from /public/images/interiors/completed/ and /ongoing/."
          />

          <div className="division-filter-bar" role="group" aria-label="Filter interior projects by status">
            {TABS.map((tab) => {
              const count =
                tab.key === 'All'
                  ? INTERIOR_PROJECTS.length
                  : INTERIOR_PROJECTS.filter(
                      (p) => (p.status || '').toLowerCase() === tab.key.toLowerCase()
                    ).length;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`division-filter-chip ${activeTab === tab.key ? 'active' : ''}`}
                >
                  <span>{tab.label}</span>
                  <span className="division-filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="division-projects-grid">
              {filteredProjects.map((project) => {
                const isCompleted =
                  String(project.status || '').toLowerCase() === 'completed';
                const galleryCount = project.images ? project.images.length : 0;

                return (
                  <article
                    key={project.id}
                    className="card division-project-card"
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    aria-label={`View gallery for ${project.title}`}
                  >
                    <div className="division-card-media">
                      {project.coverFit === 'contain' && project.images && project.images[0] && (
                        <img
                          src={project.images[0]}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="division-card-backdrop-blur"
                        />
                      )}
                      {project.images && project.images[0] ? (
                        <img
                          src={project.images[0]}
                          alt={`${project.title} — ${project.location}`}
                          loading="lazy"
                          decoding="async"
                          className={
                            project.coverFit === 'contain'
                              ? 'division-card-img division-card-img-contain'
                              : 'division-card-img'
                          }
                        />
                      ) : (
                        <div className="neutral-image-placeholder">
                          <ImageOff size={28} color="var(--accent)" />
                          <span>Image Pending</span>
                        </div>
                      )}
                      <span
                        className={`badge ${
                          isCompleted ? 'badge-realtor' : 'badge-gold'
                        } division-card-status`}
                      >
                        {project.status}
                      </span>
                      {galleryCount > 1 && (
                        <span className="division-card-gallery-count">
                          <Images size={13} />
                          <span>{galleryCount}</span>
                        </span>
                      )}
                    </div>
                    <div className="card-body division-card-body">
                      <div className="division-card-meta">
                        <span className="division-card-meta-item">
                          <MapPin size={14} color="var(--accent)" />
                          <span>{project.location}</span>
                        </span>
                        {project.year && (
                          <span className="division-card-meta-item">
                            <Calendar size={14} color="var(--accent)" />
                            <span>{project.year}</span>
                          </span>
                        )}
                      </div>
                      <h3 className="division-card-title">{project.title}</h3>
                      <p className="division-card-desc">
                        {project.type}
                      </p>
                      <div className="division-card-footer">
                        <span className="division-card-link">
                          <span>View Gallery ({galleryCount} Photos)</span>
                          <ArrowRight size={15} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="division-empty-state">
              <h3>No {activeTab} Interior Works Listed</h3>
              <p>Switch back to All Projects to view all interior installations.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveTab('All')}
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Our Clients */}
      <ClientsSection
        clients={INTERIOR_CLIENTS}
        badge="Trusted Patrons"
        title="Our Interior Clients"
        subtitle="Serving institutional centres, nationalised banks, and commercial campuses with integrated interior & furniture fit-outs."
        bgClass="section-white"
        layout="marquee"
      />

      {/* 5. Enquiry Form & Contact Block */}
      <section className="section section-tinted" id="contact">
        <div className="container">
          <SectionHeading
            badge="Interiors Desk"
            title="Start Your Interior Fit-Out Enquiry"
            subtitle="Connect with our Durgapur or Kolkata offices by phone, email, WhatsApp, or use the enquiry form below."
          />

          <div className="grid-2" style={{ gap: '2.5rem', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {displayOffices.map((office) => (
                <div key={office.id} className="card office-detail-card">
                  <span className="badge badge-gold" style={{ marginBottom: '0.6rem' }}>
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
                          {idx > 0 && ', '}
                          <a href={em.href} className="office-inline-link">
                            {em.display}
                          </a>
                        </React.Fragment>
                      ))}
                    </span>
                  </div>
                </div>
              ))}

              <div className="office-quick-ctas">
                <button
                  type="button"
                  className="btn btn-gold btn-lg"
                  onClick={() => openQuoteModal('Interiors')}
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={17} />
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Anubhuti Interiors, I would like to discuss an interior fit-out project.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp-solid btn-lg"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp ({COMPANY_CONTACT.whatsappDisplay})</span>
                </a>
              </div>
            </div>

            <ContactForm
              defaultDivision="Interiors"
              source="Interiors Page Form"
              title="Interior Design Enquiry"
              subtitle="Tell us about your residential or commercial space, timeline, and fit-out requirements."
            />
          </div>
        </div>
      </section>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default Interiors;
