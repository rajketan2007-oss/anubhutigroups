import React, { useState, useEffect, useMemo } from 'react';
import {
  Building2,
  Factory,
  Anvil,
  GraduationCap,
  Hammer,
  DraftingCompass,
  Zap,
  Flame,
  Wind,
  Droplets,
  Wrench,
  Gauge,
  Trees,
  ShieldCheck,
  HardHat,
  MapPin,
  Calendar,
  Maximize,
  Briefcase,
  ArrowRight,
  Images,
  Phone,
  Mail,
  MessageCircle,
  User,
  CheckCircle2,
  Cog,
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
  CONSTRUCTION_SERVICES,
  CONSTRUCTION_PROJECTS,
  OWN_MACHINERY,
  SPECIALIST_PARTNERS,
  ASSOCIATES,
  CORE_CLIENTS,
  PROJECT_CLIENTS,
  PROJECT_STATS,
  getYearsOfExperience,
  buildWhatsAppUrl,
} from '../data/company';

const SERVICE_ICONS = {
  Building2,
  Factory,
  Anvil,
  GraduationCap,
  Hammer,
  DraftingCompass,
  Zap,
  Flame,
  Wind,
  Droplets,
  Wrench,
  Gauge,
  Trees,
};

const FILTER_TABS = [
  { key: 'all', label: 'All Projects' },
  { key: 'ongoing', label: 'Ongoing' },
  { key: 'completed', label: 'Completed' },
];

const Construction = () => {
  const { openQuoteModal } = useModal();
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const yearsExp = getYearsOfExperience();

  useEffect(() => {
    setPageSEO({
      title: `${COMPANY_PROFILE.constructionName} | Civil & Electrical Contractor Since ${COMPANY_PROFILE.establishedYear}`,
      description: `${COMPANY_PROFILE.constructionName} (${COMPANY_PROFILE.groupName}) — ${COMPANY_PROFILE.tagline}. Civil, Mechanical, Electrical & Structural construction across West Bengal & India.`,
      path: '/construction',
    });
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return CONSTRUCTION_PROJECTS;
    return CONSTRUCTION_PROJECTS.filter((p) => p.filterGroup === filter);
  }, [filter]);

  const registeredOffice = COMPANY_CONTACT.offices.find((o) => o.id === 'registered');
  const kolkataOffice = COMPANY_CONTACT.offices.find((o) => o.id === 'kolkata');
  const displayOffices = [registeredOffice, kolkataOffice].filter(Boolean);

  return (
    <div className="construction-page">
      {/* 1. Hero */}
      <PageHero
        badge={`Est. ${COMPANY_PROFILE.establishedYear} • ${yearsExp}+ Years of Experience`}
        badgeClass="badge-construction"
        title={COMPANY_PROFILE.constructionName}
        subtitle={`${COMPANY_PROFILE.tagline} — ${COMPANY_PROFILE.type}.`}
        bgImage="/images/hero/construction.webp"
        breadcrumbs={[{ name: 'Anubhuti Construction', path: null }]}
      />

      {/* 2. Company Intro & Turnkey Capability */}
      <section className="section section-white" id="intro">
        <div className="container">
          <div className="grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            <div>
              <span className="badge badge-gold" style={{ marginBottom: '0.85rem' }}>
                About {COMPANY_PROFILE.constructionName}
              </span>
              <h2 className="section-heading" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', color: 'var(--primary)', marginBottom: '1.15rem' }}>
                Multidisciplinary Engineering &amp; Turnkey Civil Execution Since {COMPANY_PROFILE.establishedYear}
              </h2>
              <p style={{ color: 'var(--text)', lineHeight: 1.75, marginBottom: '1rem' }}>
                {COMPANY_PROFILE.intro}
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.75, marginBottom: '1.5rem' }}>
                {COMPANY_PROFILE.turnkeyCapability}
              </p>
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-gold btn-lg"
                  onClick={() => openQuoteModal('Construction')}
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={17} />
                </button>
                <a href="#projects" className="btn btn-outline-primary btn-lg">
                  <span>Explore {PROJECT_STATS.total} Projects</span>
                </a>
              </div>
            </div>

            <div className="construction-intro-stats-grid">
              <div className="card intro-stat-card">
                <div className="intro-stat-val">{yearsExp}+</div>
                <div className="intro-stat-lbl">Years of Experience (Est. {COMPANY_PROFILE.establishedYear})</div>
              </div>
              <div className="card intro-stat-card">
                <div className="intro-stat-val">{PROJECT_STATS.completedCount}</div>
                <div className="intro-stat-lbl">Completed Infrastructure Projects</div>
              </div>
              <div className="card intro-stat-card">
                <div className="intro-stat-val">{PROJECT_STATS.ongoingCount}</div>
                <div className="intro-stat-lbl">
                  Ongoing &amp; Final Billing ({PROJECT_STATS.strictOngoingCount} + {PROJECT_STATS.finalBillingCount})
                </div>
              </div>
              <div className="card intro-stat-card">
                <div className="intro-stat-val">{PROJECT_STATS.machineryCategoriesCount}</div>
                <div className="intro-stat-lbl">Owned Machinery &amp; Plant Categories</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Projects Portfolio (All / Ongoing / Completed) */}
      <section className="section section-tinted" id="projects">
        <div className="container">
          <SectionHeading
            badge="Executed & Active Works"
            title="Construction Project Portfolio"
            subtitle="Browse all 18 institutional, PSU banking, residential, defence, and IT infrastructure projects. Select any card for multi-photo gallery, scope of work, dates, and exact contract value."
          />

          <div className="division-filter-bar" role="group" aria-label="Filter projects by status">
            {FILTER_TABS.map((tab) => {
              const count =
                tab.key === 'all'
                  ? CONSTRUCTION_PROJECTS.length
                  : CONSTRUCTION_PROJECTS.filter((p) => p.filterGroup === tab.key).length;
              const isActive = filter === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`division-filter-chip ${isActive ? 'active' : ''}`}
                >
                  <span>{tab.label}</span>
                  <span className="division-filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="division-projects-grid">
            {filteredProjects.map((project) => {
              const isCompleted = project.status === 'completed';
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
                  aria-label={`View gallery and details for ${project.title}`}
                >
                  <div className="division-card-media">
                    {project.coverFit === 'contain' && (
                      <img
                        src={project.coverImage}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="division-card-backdrop-blur"
                      />
                    )}
                    <img
                      src={project.coverImage}
                      alt={`${project.title} — ${project.location}`}
                      loading="lazy"
                      decoding="async"
                      style={
                        project.coverPosition
                          ? { objectPosition: project.coverPosition }
                          : undefined
                      }
                      className={
                        project.coverFit === 'contain'
                          ? 'division-card-img division-card-img-contain'
                          : 'division-card-img'
                      }
                    />
                    <span
                      className={`badge ${
                        isCompleted ? 'badge-realtor' : 'badge-gold'
                      } division-card-status`}
                    >
                      {project.statusLabel}
                    </span>

                    {project.valueShort && (
                      <span className="division-card-value-pill">{project.valueShort}</span>
                    )}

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
                    </div>

                    <h3 className="division-card-title">{project.title}</h3>

                    <div className="project-specs-mini">
                      <div>
                        <Briefcase size={13} color="var(--accent)" />
                        <span>
                          <strong>Client:</strong> {project.client}
                        </span>
                      </div>
                      <div>
                        <Maximize size={13} color="var(--accent)" />
                        <span>
                          <strong>Area / Span:</strong> {project.area}
                        </span>
                      </div>
                      <div>
                        <Calendar size={13} color="var(--accent)" />
                        <span>
                          <strong>Timeline:</strong> {project.startDate} → {project.completionDate}
                        </span>
                      </div>
                    </div>

                    <p className="division-card-desc">
                      <strong>Scope:</strong> {project.scope}
                    </p>

                    <div className="division-card-footer">
                      <span className="division-card-link">
                        <span>View Gallery &amp; Full Value</span>
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 13 Construction Services Grid */}
      <section className="section section-white" id="services">
        <div className="container">
          <SectionHeading
            badge="Core Capabilities"
            title="13 Specialized Construction Services"
            subtitle="Complete civil, structural, electrical, HVAC, fire safety, PHE, waterproofing, and landscape engineering under single-point responsibility."
          />

          <div className="services-thirteen-grid">
            {CONSTRUCTION_SERVICES.map((svc, idx) => {
              const IconComp = SERVICE_ICONS[svc.iconName] || Building2;
              return (
                <div key={svc.id} className="card service-compact-card">
                  <div className="service-compact-top">
                    <div className="service-compact-icon">
                      <IconComp size={22} color="var(--primary)" />
                    </div>
                    <span className="service-compact-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="service-compact-title">{svc.title}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Quality Policy & Health & Safety */}
      <section className="section section-tinted" id="quality-safety">
        <div className="container">
          <SectionHeading
            badge="Operational Standards"
            title="Quality Policy &amp; Health &amp; Safety"
            subtitle="Committed to consistent workmanship, tested materials, and zero-compromise site safety across every active location."
          />

          <div className="grid-2" style={{ gap: '2rem' }}>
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
        </div>
      </section>

      {/* 6. Own Machinery Fleet (19 Categories) */}
      <section className="section section-white" id="machinery">
        <div className="container">
          <SectionHeading
            badge="Owned Plant & Equipment"
            title={`Own Machinery Fleet (${PROJECT_STATS.machineryCategoriesCount} Categories)`}
            subtitle="In-house plant, earthmoving, concrete batching, laboratory testing, and power backup fleet ensuring schedule control."
          />

          <div className="machinery-table-wrap card">
            <div className="machinery-grid">
              {OWN_MACHINERY.map((item, idx) => (
                <div key={item.name} className="machinery-row">
                  <div className="machinery-item-left">
                    <span className="machinery-idx">{String(idx + 1).padStart(2, '0')}</span>
                    <Cog size={15} color="var(--accent)" style={{ flexShrink: 0 }} />
                    <span className="machinery-name">{item.name}</span>
                  </div>
                  <span className="machinery-qty">Qty: {item.qty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Specialist Partners & 33 Associates Grid */}
      <section className="section section-tinted" id="partners">
        <div className="container">
          <SectionHeading
            badge="Execution Ecosystem"
            title="Specialist Partners &amp; Brand Associates"
            subtitle="Supported by dedicated engineering domain specialists alongside 33 trusted national and international brand associates."
          />

          <div className="specialist-partners-grid" style={{ marginBottom: '3rem' }}>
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

      {/* 8. Our Clients (Sliding Marquee Carousel) */}
      <ClientsSection
        clients={CORE_CLIENTS}
        projectClients={PROJECT_CLIENTS}
        layout="marquee"
        bgClass="section-white"
        subtitle="Serving PSU authorities, public-sector banks, central & state corporations, and institutional trusts across India."
      />

      {/* 9. Contact Block (Registered & Kolkata Offices + Request a Quote + WhatsApp + Form) */}
      <section className="section section-tinted" id="contact">
        <div className="container">
          <SectionHeading
            badge="Project Enquiries"
            title="Connect With Our Construction Offices"
            subtitle="Reach our Registered Office in Durgapur or our Kolkata Office directly, chat on WhatsApp, or submit your project brief."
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
                  onClick={() => openQuoteModal('Construction')}
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={17} />
                </button>
                <a
                  href={buildWhatsAppUrl('Hello Anubhuti Construction, I have an engineering / tender enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp-solid btn-lg"
                >
                  <MessageCircle size={18} />
                  <span>Chat on WhatsApp ({COMPANY_CONTACT.whatsappDisplay})</span>
                </a>
              </div>
            </div>

            <ContactForm
              defaultDivision="Construction"
              source="Construction Page Form"
              title="Construction Enquiry Form"
              subtitle="Share your project scope, location, and schedule. Our Durgapur & Kolkata teams respond promptly."
            />
          </div>
        </div>
      </section>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default Construction;
