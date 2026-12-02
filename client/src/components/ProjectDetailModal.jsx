import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Maximize,
  Tag,
  Building2,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';

const ProjectDetailModal = ({ project, onClose }) => {
  const { openQuoteModal } = useModal();
  const [activeSlide, setActiveSlide] = useState(0);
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
    setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
  }, [hasMultiple, images.length]);

  const nextSlide = useCallback(() => {
    if (!hasMultiple) return;
    setActiveSlide((prev) => (prev + 1) % images.length);
  }, [hasMultiple, images.length]);

  useEffect(() => {
    setActiveSlide(0);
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

  const isRealtor = project.division === 'Realtor';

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
          <img
            src={images[activeSlide] || project.coverImage}
            alt={`${project.title} view ${activeSlide + 1}`}
            className="project-detail-main-img"
          />

          <span
            className={`badge ${
              project.status === 'Completed' ? 'badge-realtor' : 'badge-gold'
            } project-detail-status-badge`}
          >
            {project.status}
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
                    onClick={() => setActiveSlide(idx)}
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
              {project.division}
            </span>
            {isRealtor && project.propertyType && (
              <span className="badge badge-realtor" style={{ marginBottom: 0 }}>
                <Building2 size={12} />
                <span>{project.propertyType}</span>
              </span>
            )}
          </div>

          <h2 id="project-detail-title" className="project-detail-title">
            {project.title}
          </h2>

          <div className="project-detail-facts">
            <div className="project-detail-fact">
              <MapPin size={16} color="var(--accent)" />
              <span>{project.location}</span>
            </div>
            <div className="project-detail-fact">
              <Calendar size={16} color="var(--accent)" />
              <span>{project.year}</span>
            </div>
            {project.area && (
              <div className="project-detail-fact">
                <Maximize size={16} color="var(--accent)" />
                <span>{project.area}</span>
              </div>
            )}
            {isRealtor && project.price && (
              <div className="project-detail-fact">
                <Tag size={16} color="var(--accent)" />
                <strong>{project.price}</strong>
              </div>
            )}
          </div>

          <p className="project-detail-description">{project.description}</p>

          {project.specs && project.specs.length > 0 && (
            <div className="project-detail-specs">
              {project.specs.map((spec, idx) => (
                <span key={idx} className="project-detail-spec-chip">
                  <Layers size={12} color="var(--accent)" />
                  <span>{spec}</span>
                </span>
              ))}
            </div>
          )}

          <div className="project-detail-actions">
            <button
              type="button"
              className="btn btn-gold btn-lg"
              onClick={() => {
                onClose();
                openQuoteModal(project.division || 'General');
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
