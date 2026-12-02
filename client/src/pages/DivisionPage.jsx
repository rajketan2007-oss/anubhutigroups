import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin,
  Calendar,
  ArrowRight,
  Images,
  Building2,
  Tag,
  Maximize,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ProjectDetailModal from '../components/ProjectDetailModal';
import ClientsSection from '../components/ClientsSection';
import ContactForm from '../components/ContactForm';
import { useModal } from '../context/ModalContext';
import { PROJECTS_BY_DIVISION, DIVISIONS_META } from '../data/projects';

const STATUS_FILTERS = ['All', 'Completed', 'Ongoing'];

/**
 * Reusable Division Portfolio Template
 * Used by /construction, /interiors, and /realtor routes.
 * Reads projects automatically from `client/src/data/projects.js`.
 */
const DivisionPage = ({ division }) => {
  const { openQuoteModal } = useModal();
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const meta = useMemo(
    () => DIVISIONS_META.find((d) => d.key === division) || DIVISIONS_META[0],
    [division]
  );

  const divisionProjects = useMemo(
    () => PROJECTS_BY_DIVISION[division] || [],
    [division]
  );

  const filteredProjects = useMemo(() => {
    if (statusFilter === 'All') return divisionProjects;
    return divisionProjects.filter(
      (p) => (p.status || '').toLowerCase() === statusFilter.toLowerCase()
    );
  }, [divisionProjects, statusFilter]);

  useEffect(() => {
    document.title = `${meta.name} | Portfolio & Projects | Anubhuti Group`;
    setStatusFilter('All');
    setSelectedProject(null);
    window.scrollTo(0, 0);
  }, [division, meta.name]);

  const isRealtor = division === 'realtor';

  return (
    <div className="division-page">
      {/* 1. Top Banner with Breadcrumb */}
      <PageHero
        badge={meta.badge}
        badgeClass={meta.badgeClass}
        title={meta.name}
        subtitle={meta.bannerDescription}
        bgImage={meta.heroImage}
        breadcrumbs={[{ name: meta.name, path: null }]}
      />

      {/* 2. Division Gallery & Status Filter Chips */}
      <section className="section" id="division-gallery">
        <div className="container">
          <SectionHeading
            badge={`${meta.shortName} Portfolio`}
            title={`Explore ${meta.shortName} Projects`}
            subtitle="Select any project card below to view full gallery images, architectural highlights, and site specifications."
          />

          {/* Filter Chips: All / Completed / Ongoing */}
          <div className="division-filter-bar" role="group" aria-label="Filter projects by status">
            {STATUS_FILTERS.map((chip) => {
              const count =
                chip === 'All'
                  ? divisionProjects.length
                  : divisionProjects.filter(
                      (p) => (p.status || '').toLowerCase() === chip.toLowerCase()
                    ).length;

              const isActive = statusFilter === chip;

              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setStatusFilter(chip)}
                  className={`division-filter-chip ${isActive ? 'active' : ''}`}
                >
                  <span>{chip}</span>
                  <span className="division-filter-count">{count}</span>
                </button>
              );
            })}
          </div>

          {/* 3-Col Desktop / 2-Col Tablet / 1-Col Mobile Grid */}
          {filteredProjects.length === 0 ? (
            <div className="division-empty-state">
              <h3>No {statusFilter} Projects Listed Currently</h3>
              <p>Reset the filter to view all projects in {meta.name}.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setStatusFilter('All')}
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="division-projects-grid">
              {filteredProjects.map((project, idx) => {
                const galleryCount =
                  Array.isArray(project.images) && project.images.length > 0
                    ? project.images.length
                    : 1;

                return (
                  <article
                    key={project.id}
                    className="card division-project-card"
                    style={{ animationDelay: `${Math.min(idx * 60, 300)}ms` }}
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
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="division-card-img"
                      />

                      {/* Status Tag */}
                      <span
                        className={`badge ${
                          project.status === 'Completed'
                            ? 'badge-realtor'
                            : 'badge-gold'
                        } division-card-status`}
                      >
                        {project.status}
                      </span>

                      {/* Multi-Image Indicator */}
                      {galleryCount > 1 && (
                        <span className="division-card-photos-badge">
                          <Images size={13} />
                          <span>{galleryCount} Photos</span>
                        </span>
                      )}
                    </div>

                    <div className="division-card-body">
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

                      {/* Realtor Extra Info: Property Type & Price / Area */}
                      {isRealtor && (
                        <div className="division-realtor-meta">
                          {project.propertyType && (
                            <span className="division-realtor-tag">
                              <Building2 size={13} color="var(--accent)" />
                              <span>{project.propertyType}</span>
                            </span>
                          )}
                          {project.price && (
                            <span className="division-realtor-tag">
                              <Tag size={13} color="var(--accent)" />
                              <span>{project.price}</span>
                            </span>
                          )}
                          {project.area && (
                            <span className="division-realtor-tag">
                              <Maximize size={13} color="var(--accent)" />
                              <span>{project.area}</span>
                            </span>
                          )}
                        </div>
                      )}

                      <div className="division-card-footer">
                        <span className="division-card-cta">
                          <span>View Project Gallery</span>
                          <ArrowRight size={15} color="var(--accent)" />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Bottom Consultation CTA */}
          <div className="division-bottom-cta">
            <div>
              <h3>Planning a {meta.shortName} Project?</h3>
              <p>
                Speak directly with our senior engineering and design directors for bespoke estimates, site visits, and timelines.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-gold btn-lg"
              onClick={() => openQuoteModal(meta.modalDivision)}
            >
              <span>Request a Consultation</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Trusted Clients Section */}
      <ClientsSection />

      {/* 4. Direct Inquiry Form */}
      <section className="section" id="division-enquiry">
        <div className="container" style={{ maxWidth: '850px' }}>
          <SectionHeading
            badge="Direct Inquiry"
            title={`Consult with ${meta.name}`}
            subtitle="Submit your requirements below and our executive team will connect via WhatsApp and phone."
          />

          <ContactForm
            defaultDivision={meta.modalDivision}
            source={`${meta.name} Portfolio Page`}
            title={`Request ${meta.shortName} Consultation`}
            subtitle="Share your location, project scope, and preferred dates."
          />
        </div>
      </section>

      {/* Project Detail Modal with Gallery Lightbox */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default DivisionPage;
