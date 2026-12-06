import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Wrench,
  Clock,
  Cpu,
  MapPin,
  Calendar,
  Sparkles,
  CheckCircle2,
  Phone,
  MessageCircle,
  Images,
  HardHat,
} from 'lucide-react';
import HeroSlider from '../components/HeroSlider';
import SectionHeading from '../components/SectionHeading';
import ClientsSection from '../components/ClientsSection';
import ProjectDetailModal from '../components/ProjectDetailModal';
import { useModal } from '../context/ModalContext';
import { setPageSEO } from '../utils/seo';
import {
  COMPANY_PROFILE,
  COMPANY_CONTACT,
  DIVISIONS_META,
  CONSTRUCTION_PROJECTS,
  CORE_CLIENTS,
  PROJECT_CLIENTS,
  ASSOCIATES,
  PROJECT_STATS,
  CUMULATIVE_TURNOVER_CR,
  getYearsOfExperience,
  buildWhatsAppUrl,
} from '../data/company';

const FEATURED_PROJECTS = CONSTRUCTION_PROJECTS.filter((p) => p.isFeatured).slice(0, 6);

const Home = () => {
  const { openQuoteModal } = useModal();
  const [selectedProject, setSelectedProject] = useState(null);
  const yearsExp = getYearsOfExperience();

  useEffect(() => {
    setPageSEO({
      title: `${COMPANY_PROFILE.groupName} | ${COMPANY_PROFILE.tagline}`,
      description: `${COMPANY_PROFILE.groupName} (${COMPANY_PROFILE.constructionName}, Est. ${COMPANY_PROFILE.establishedYear}) — Civil, Mechanical, Electrical & Structural Construction across West Bengal & India.`,
      path: '/',
    });
    window.scrollTo(0, 0);
  }, []);

  const statsList = [
    {
      label: `Years of Experience (Est. ${COMPANY_PROFILE.establishedYear})`,
      value: `${yearsExp}+`,
      hint: `Since ${COMPANY_PROFILE.establishedYear}`,
    },
    {
      label: 'Projects Completed',
      value: `${PROJECT_STATS.completedCount}`,
      hint: 'Verified Deliveries',
    },
    {
      label: 'Ongoing Projects',
      value: `${PROJECT_STATS.ongoingCount}`,
      hint: `${PROJECT_STATS.strictOngoingCount} Active • ${PROJECT_STATS.finalBillingCount} Final Billing`,
    },
    {
      label: '5-FY Cumulative Turnover',
      value: `₹${CUMULATIVE_TURNOVER_CR.toFixed(2)} Cr`,
      hint: 'FY 2021–22 to FY 2025–26',
    },
    {
      label: 'Skilled Technical Professionals',
      value: `${PROJECT_STATS.technicalTeamCount}`,
      hint: 'Plus Leadership Partner',
    },
    {
      label: 'Own Machinery Fleet',
      value: `${PROJECT_STATS.machineryCategoriesCount}`,
      hint: 'Owned Equipment Categories',
    },
  ];

  const whyChooseUs = [
    {
      icon: ShieldCheck,
      title: 'Assured Quality Policy',
      desc: COMPANY_PROFILE.qualityPolicy,
    },
    {
      icon: HardHat,
      title: 'Health & Safety Commitment',
      desc: COMPANY_PROFILE.healthAndSafetyPolicy,
    },
    {
      icon: Cpu,
      title: 'In-House Engineering & Electrical',
      desc: 'In-house design, detail engineering, site supervision, and full internal & external electrical capabilities for single-point accountability.',
    },
    {
      icon: Wrench,
      title: '19 Categories of Own Machinery',
      desc: 'Self-reliant execution supported by owned concrete batching plants, transit mixers, pumps, PC-200 excavators, JCBs, and testing laboratories.',
    },
    {
      icon: Clock,
      title: 'Turnkey Mobilisation',
      desc: COMPANY_PROFILE.turnkeyCapability,
    },
  ];

  return (
    <div className="home-page">
      {/* 1. HERO SHOWCASE SLIDER */}
      <HeroSlider openQuoteModal={openQuoteModal} />

      {/* 2. FOUR DIVISIONS OVERVIEW */}
      <section className="section section-white" id="divisions" aria-labelledby="our-divisions-heading">
        <div className="container">
          <SectionHeading
            badge="Four Pillars of Excellence"
            title="Our Divisions"
            subtitle="Explore Anubhuti Group’s operating divisions across civil infrastructure, real estate services, interior solutions, and upcoming hospitality."
          />

          <div className="divisions-showcase-grid">
            {DIVISIONS_META.map((div) => (
              <Link
                key={div.key}
                to={div.path}
                className="division-showcase-card"
                aria-label={`Explore ${div.name}`}
              >
                <div className="division-showcase-media">
                  <img
                    src={div.heroImage}
                    alt={`${div.name} division showcase`}
                    loading="lazy"
                    decoding="async"
                    className="division-showcase-img"
                  />
                  <div className="division-showcase-overlay" aria-hidden="true" />
                  {div.comingSoon && (
                    <span className="badge hero-coming-soon-badge division-coming-soon-pill">
                      <Sparkles size={11} />
                      <span>Coming Soon</span>
                    </span>
                  )}
                </div>

                <div className="division-showcase-body">
                  <h3 className="division-showcase-title">{div.shortName}</h3>
                  <p className="division-showcase-tagline">{div.tagline}</p>
                  <span className="division-showcase-cta">
                    <span>{div.comingSoon ? 'Preview Upcoming' : 'View Projects'}</span>
                    <ArrowRight size={15} className="division-cta-arrow" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. STATISTICS STRIP (Verified Company Metrics & Dynamic Experience) */}
      <section className="stats-banner" aria-label="Verified Group Metrics">
        <div className="container">
          <div className="stats-grid-six">
            {statsList.map((stat) => (
              <div key={stat.label} className="stat-item">
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-subhint">{stat.hint}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS (6 Projects: Mix of Ongoing & Completed) */}
      <section className="section section-white" id="featured-projects">
        <div className="container">
          <SectionHeading
            badge="Construction Portfolio"
            title="Featured Projects"
            subtitle="Selected ongoing and completed institutional, banking, and civil infrastructure assignments executed by Anubhuti Construction."
          />

          <div className="grid-3">
            {FEATURED_PROJECTS.map((project) => {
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
                  aria-label={`View details for ${project.title}`}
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
                      <span className="division-card-meta-item">
                        <Calendar size={14} color="var(--accent)" />
                        <span>{project.year}</span>
                      </span>
                    </div>

                    <h3 className="division-card-title">{project.title}</h3>
                    <p className="division-card-desc">
                      <strong>Client:</strong> {project.client} • {project.area}
                    </p>

                    <div className="division-card-footer">
                      <span className="division-card-link">
                        <span>View Project Details</span>
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
            <Link to="/construction#projects" className="btn btn-primary btn-lg">
              <span>View All {PROJECT_STATS.total} Construction Projects</span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US (Verified Principles Only) */}
      <section className="section section-tinted" id="why-choose-us">
        <div className="container">
          <SectionHeading
            badge="Engineering Discipline"
            title="Why Clients Trust Anubhuti"
            subtitle="Built on disciplined project governance since 2002: quality materials, safety norms, in-house engineering, owned equipment, and turnkey speed."
          />

          <div className="why-choose-grid">
            {whyChooseUs.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="card pillar-card">
                  <div className="pillar-icon-wrap">
                    <IconComp size={24} color="var(--primary)" />
                  </div>
                  <h3 className="pillar-title">{item.title}</h3>
                  <p className="pillar-desc">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. OUR CLIENTS */}
      <ClientsSection
        clients={CORE_CLIENTS}
        projectClients={PROJECT_CLIENTS}
        bgClass="section-white"
      />

      {/* 7. ASSOCIATES & BRAND PARTNERS STRIP */}
      <section className="section section-tinted" id="associates">
        <div className="container">
          <SectionHeading
            badge="Material & Engineering Ecosystem"
            title={`${PROJECT_STATS.associatesCount} Associate & Brand Partners`}
            subtitle="Partnering with respected Indian and global manufacturers across structural steel, cement, glazing, elevators, MEP, and finishing systems."
          />

          <div className="associates-chip-grid" aria-label="Associate brand partners">
            {ASSOCIATES.map((brand) => (
              <div key={brand} className="associate-chip">
                <CheckCircle2 size={14} color="var(--accent)" />
                <span>{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CONTACT CTA */}
      <section className="section cta-banner-section">
        <div className="container">
          <div className="cta-banner-inner">
            <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
              {COMPANY_PROFILE.tagline}
            </span>
            <h2 className="cta-banner-title">
              Discuss Your Upcoming Project With Our Engineering Team
            </h2>
            <p className="cta-banner-subtitle">
              Connect with our Registered &amp; Correspondence Offices in Durgapur or our Kolkata
              Office for civil tenders, turnkey execution, or consultations.
            </p>
            <div className="cta-banner-actions">
              <button
                type="button"
                className="btn btn-gold btn-lg"
                onClick={() => openQuoteModal('Construction')}
              >
                <span>Get a Quote</span>
                <ArrowRight size={17} />
              </button>
              <a
                href={buildWhatsAppUrl('Hello Anubhuti Group, I would like to discuss a project.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-white btn-lg"
              >
                <MessageCircle size={18} />
                <span>WhatsApp ({COMPANY_CONTACT.whatsappDisplay})</span>
              </a>
              <a
                href={COMPANY_CONTACT.primaryPhone.href}
                className="btn btn-outline-white btn-lg"
              >
                <Phone size={17} />
                <span>Call {COMPANY_CONTACT.primaryPhone.display}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
};

export default Home;
