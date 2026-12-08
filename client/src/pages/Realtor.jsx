import React, { useEffect, useState } from 'react';
import {
  Home,
  Building,
  Briefcase,
  LandPlot,
  Megaphone,
  KeyRound,
  MessageSquare,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowRight,
  ImageOff,
  User,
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
  REALTOR_SERVICES,
  REALTOR_PROJECTS,
  REALTOR_CLIENTS,
  REALTOR_CLIENT_SHOW_GROUP_FALLBACK,
  CORE_CLIENTS,
  buildWhatsAppUrl,
} from '../data/company';

const REALTOR_ICONS = {
  Home,
  Building,
  Briefcase,
  LandPlot,
  Megaphone,
  KeyRound,
  MessageSquare,
};

const Realtor = () => {
  const { openQuoteModal } = useModal();
  const [selectedListing, setSelectedListing] = useState(null);

  useEffect(() => {
    setPageSEO({
      title: `Anubhuti Realtor | Real Estate Services | ${COMPANY_PROFILE.groupName}`,
      description:
        'Anubhuti Realtor — property buying, selling, commercial leasing, land & plot advisory, project marketing, and real estate consultation.',
      path: '/realtor',
    });
    window.scrollTo(0, 0);
  }, []);

  const registeredOffice = COMPANY_CONTACT.offices.find((o) => o.id === 'registered');
  const kolkataOffice = COMPANY_CONTACT.offices.find((o) => o.id === 'kolkata');
  const displayOffices = [registeredOffice, kolkataOffice].filter(Boolean);

  return (
    <div className="realtor-page">
      {/* 1. Top Banner */}
      <PageHero
        badge="Real Estate Division"
        badgeClass="badge-realtor"
        title="Anubhuti Realtor"
        subtitle="Property buying, selling, leasing, land & plot advisory, project marketing, property management, and consultation."
        bgImage="/images/realtor/regal-sanctuary.jpg"
        breadcrumbs={[{ name: 'Anubhuti Realtor', path: null }]}
      />

      {/* 2. Realtor Services Grid */}
      <section className="section section-white" id="services">
        <div className="container">
          <SectionHeading
            badge="Real Estate Services"
            title="Comprehensive Property Advisory"
            subtitle="Dedicated guidance across residential property buying & selling, commercial leasing, land & plot advisory, and project marketing."
          />

          <div className="grid-3">
            {REALTOR_SERVICES.map((svc) => {
              const IconComp = REALTOR_ICONS[svc.iconName] || Home;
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
        </div>
      </section>

      {/* 3. Property / Project Gallery */}
      <section className="section section-tinted" id="listings">
        <div className="container">
          <SectionHeading
            badge="Portfolio Gallery"
            title="Featured Real Estate Developments"
            subtitle="Explore residential developments showcased by Anubhuti Realtor. Select any project to preview visuals and enquire for details."
          />

          {REALTOR_PROJECTS.length > 0 ? (
            <div className="division-projects-grid">
              {REALTOR_PROJECTS.map((item) => (
                <article
                  key={item.id}
                  className="card division-project-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedListing(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedListing(item);
                    }
                  }}
                >
                  <div className="division-card-media">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.location}`}
                        loading="lazy"
                        decoding="async"
                        className="division-card-img"
                      />
                    ) : (
                      <div className="neutral-image-placeholder">
                        <ImageOff size={28} color="var(--accent)" />
                        <span>Image Pending</span>
                      </div>
                    )}
                    {item.status && (
                      <span className="badge badge-realtor division-card-status">
                        {item.status}
                      </span>
                    )}
                  </div>
                  <div className="card-body division-card-body">
                    <h3 className="division-card-title">{item.title}</h3>
                    <p className="division-card-desc">
                      {item.type}
                    </p>
                    <p className="division-card-desc" style={{ fontSize: '0.84rem', marginBottom: '0.75rem' }}>
                      {item.location}
                    </p>
                    <div className="division-card-footer">
                      <span className="division-card-link">
                        <span>View Project Preview</span>
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="division-empty-state">
              <h3>Upcoming Developments</h3>
              <p>Connect with our Realtor desk to receive current property availability and floor plans.</p>
            </div>
          )}
        </div>
      </section>

      {/* 4. Our Clients */}
      <ClientsSection
        clients={REALTOR_CLIENTS.length > 0 ? REALTOR_CLIENTS : CORE_CLIENTS}
        badge="Trusted By Group Patrons"
        title={REALTOR_CLIENTS.length > 0 ? 'Our Clients' : 'Trusted Across Anubhuti Group'}
        subtitle="Serving institutional and private patrons backed by the Anubhuti Group legacy since 2002."
        bgClass="section-white"
        layout="marquee"
      />

      {/* 5. Enquiry Form & Contact Block */}
      <section className="section section-tinted" id="contact">
        <div className="container">
          <SectionHeading
            badge="Real Estate Desk"
            title="Request a Real Estate Consultation"
            subtitle="Reach out to our Durgapur or Kolkata offices via phone, email, WhatsApp, or submit your property requirement below."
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
                  onClick={() => openQuoteModal('Realtor')}
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={17} />
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Anubhuti Realtor, I have a real estate requirement.')}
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
              defaultDivision="Realtor"
              source="Realtor Page Form"
              title="Realtor Enquiry Form"
              subtitle="Specify whether you are looking to buy, sell, lease, or consult on land/plots."
            />
          </div>
        </div>
      </section>

      <ProjectDetailModal project={selectedListing} onClose={() => setSelectedListing(null)} />
    </div>
  );
};

export default Realtor;
