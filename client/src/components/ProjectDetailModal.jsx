import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Maximize,
  Building2,
  IndianRupee,
  Briefcase,
  ArrowRight,
  ImageOff,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';

const ProjectDetailModal = ({ project, onClose }) => {
  const { openQuoteModal } = useModal();
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgError, setImgError] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const images = React.useMemo(() => {
    if (!project) return [];
    const list = [
      project.coverImage,
      ...(Array.isArray(project.images) ? project.images : []),
    ].filter(Boolean);
    return [...new Set(list)];
  }, [project]);

  const hasMultiple = images.length > 1;

  const prevSlide = useCallback(() => {
    if (!hasMultiple) return;
    setImgError(false);
    setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
  }, [hasMultiple, images.length]);

  const nextSlide = useCallback(() => {
    if (!hasMultiple) return;
    setImgError(false);
    setActiveSlide((prev) => (prev + 1) % images.length);
  }, [hasMultiple, images.length]);

  useEffect(() => {
    setActiveSlide(0);
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, nextSlide, prevSlide]);

  if (!project) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  const displayStatus = project.statusLabel || project.status || 'Project';
  const isCompleted =
    String(project.status || '').toLowerCase() === 'completed';

  return (
    <div
      className="modal-overlay project-detail-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <div
        className="modal-content project-detail-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn project-detail-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={20} />
        </button>

        {/* Image Gallery Slider / Lightbox */}
        <div
          className="project-detail-gallery"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {images.length > 0 && !imgError ? (
            <>
              {project.coverFit === 'contain' && activeSlide === 0 && (
                <img
                  src={images[activeSlide]}
                  alt=""
                  aria-hidden="true"
                  className="division-card-backdrop-blur"
                />
              )}
              <img
                src={images[activeSlide]}
                alt={`${project.title} — site photograph ${activeSlide + 1}`}
                className={
                  project.coverFit === 'contain' && activeSlide === 0
                    ? 'project-detail-main-img division-card-img-contain'
                    : 'project-detail-main-img'
                }
                onError={() => setImgError(true)}
              />
            </>
          ) : (
            <div className="project-detail-img-placeholder">
              <ImageOff size={36} color="var(--accent)" />
              <span>Site photograph unavailable</span>
            </div>
          )}

          <span
            className={`badge ${
              isCompleted ? 'badge-realtor' : 'badge-gold'
            } project-detail-status-badge`}
          >
            {displayStatus}
          </span>

          {hasMultiple && (
            <>
              <button
                type="button"
                className="project-detail-arrow project-detail-arrow-prev"
                onClick={prevSlide}
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="project-detail-arrow project-detail-arrow-next"
                onClick={nextSlide}
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>

              <div className="project-detail-counter">
                {activeSlide + 1} / {images.length}
              </div>

              <div className="project-detail-dots" role="tablist" aria-label="Gallery images">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => {
                      setImgError(false);
                      setActiveSlide(idx);
                    }}
                    className={`project-detail-dot ${idx === activeSlide ? 'active' : ''}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Project Details Body */}
        <div className="project-detail-body">
          <div className="project-detail-meta-row">
            <span className="badge badge-gold" style={{ marginBottom: 0 }}>
              {project.division || 'Construction'}
            </span>
            {project.valueShort && (
              <span className="badge badge-construction" style={{ marginBottom: 0 }}>
                <IndianRupee size={12} />
                <span>Value: {project.valueFull || project.valueShort}</span>
              </span>
            )}
          </div>

          <h2 id="project-detail-title" className="project-detail-title">
            {project.title}
          </h2>

          <div className="project-detail-facts">
            {project.client && (
              <div className="project-detail-fact">
                <Briefcase size={15} color="var(--accent)" />
                <span>
                  <strong>Client:</strong> {project.client}
                </span>
              </div>
            )}
            {project.location && (
              <div className="project-detail-fact">
                <MapPin size={15} color="var(--accent)" />
                <span>
                  <strong>Location:</strong> {project.location}
                </span>
              </div>
            )}
            {project.area && (
              <div className="project-detail-fact">
                <Maximize size={15} color="var(--accent)" />
                <span>
                  <strong>Area / Span:</strong> {project.area}
                </span>
              </div>
            )}
            {(project.startDate || project.completionDate) && (
              <div className="project-detail-fact">
                <Calendar size={15} color="var(--accent)" />
                <span>
                  <strong>Schedule:</strong> {project.startDate || '—'} → {project.completionDate || 'Ongoing'}
                </span>
              </div>
            )}
            {project.type && (
              <div className="project-detail-fact">
                <Building2 size={15} color="var(--accent)" />
                <span>
                  <strong>Type:</strong> {project.type}
                </span>
              </div>
            )}
          </div>

          {project.scope && (
            <div className="project-detail-scope-box">
              <strong>Scope of Work:</strong> {project.scope}
            </div>
          )}

          {project.description && (
            <p className="project-detail-description">{project.description}</p>
          )}

          <div className="project-detail-actions">
            <button
              type="button"
              className="btn btn-gold btn-lg"
              onClick={() => {
                onClose();
                openQuoteModal(project.division || 'Construction');
              }}
            >
              <span>Request a Consultation</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
