import React, { useState, useRef } from 'react';
import { MapPin, Calendar, Maximize2, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const ProjectCard = ({ project }) => {
  const { openLightbox } = useModal();
  const [slideIdx, setSlideIdx] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const images = React.useMemo(() => {
    const raw = [
      project.imageUrl,
      ...(Array.isArray(project.gallery) ? project.gallery : []),
    ].filter(Boolean);
    return [...new Set(raw)];
  }, [project.imageUrl, project.gallery]);

  const hasMultiple = images.length > 1;
  const activeImage = images[slideIdx] || project.imageUrl;

  const prevImage = (e) => {
    if (e) e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextImage = (e) => {
    if (e) e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % images.length);
  };

  const handleTouchStart = (e) => {
    if (!hasMultiple) return;
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (!hasMultiple) return;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!hasMultiple) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) setSlideIdx((prev) => (prev + 1) % images.length);
      else setSlideIdx((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const getBadgeClass = (division) => {
    if (division === 'Construction') return 'badge-construction';
    if (division === 'Interiors') return 'badge-interiors';
    return 'badge-gold';
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Project Image / Multi-Image Slider Wrapper */}
      <div
        style={{
          position: 'relative',
          height: '240px',
          overflow: 'hidden',
          backgroundColor: '#EAE6DF',
          touchAction: hasMultiple ? 'pan-y' : 'auto',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={activeImage}
          alt={`${project.title}${hasMultiple ? ` (${slideIdx + 1} of ${images.length})` : ''}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=1200&q=80';
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />

        {/* Floating Category Tag */}
        <span
          className={`badge ${getBadgeClass(project.division)}`}
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            margin: 0,
            backdropFilter: 'blur(4px)',
          }}
        >
          {project.category}
        </span>

        {/* Slide Counter Badge (when multiple photos) */}
        {hasMultiple && (
          <span
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              padding: '0.25rem 0.65rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(31, 61, 54, 0.85)',
              color: '#FAF7F2',
              fontSize: '0.72rem',
              fontWeight: 700,
              backdropFilter: 'blur(4px)',
              letterSpacing: '0.04em',
            }}
          >
            {slideIdx + 1} / {images.length}
          </span>
        )}

        {/* Prev / Next Arrows for Multi-Image Samples */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label={`Previous photo of ${project.title}`}
              style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'rgba(31, 61, 54, 0.82)',
                color: 'var(--white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(4px)',
                touchAction: 'manipulation',
                zIndex: 2,
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label={`Next photo of ${project.title}`}
              style={{
                position: 'absolute',
                right: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: 'rgba(31, 61, 54, 0.82)',
                color: 'var(--white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(4px)',
                touchAction: 'manipulation',
                zIndex: 2,
              }}
            >
              <ChevronRight size={18} />
            </button>

            {/* Bottom Dot Indicators */}
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0.3rem 0.55rem',
                borderRadius: '999px',
                backgroundColor: 'rgba(31, 61, 54, 0.72)',
                backdropFilter: 'blur(4px)',
                zIndex: 2,
              }}
            >
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(idx);
                  }}
                  aria-label={`View photo ${idx + 1} of ${project.title}`}
                  style={{
                    width: idx === slideIdx ? '18px' : '7px',
                    height: '7px',
                    borderRadius: '999px',
                    backgroundColor: idx === slideIdx ? 'var(--accent)' : 'rgba(255, 255, 255, 0.6)',
                    transition: 'width 0.25s ease, background-color 0.25s ease',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* Lightbox Zoom Icon Button */}
        <button
          type="button"
          onClick={() => openLightbox(activeImage, `${project.title} — ${project.location}`, images, slideIdx)}
          style={{
            position: 'absolute',
            bottom: '1rem',
            right: '1rem',
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            backgroundColor: 'rgba(31, 61, 54, 0.9)',
            color: 'var(--white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(4px)',
            transition: 'transform var(--transition-fast), background-color var(--transition-fast)',
            touchAction: 'manipulation',
            zIndex: 2,
          }}
          aria-label={`View enlarged image of ${project.title}`}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.backgroundColor = 'var(--accent)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.backgroundColor = 'rgba(31, 61, 54, 0.85)';
          }}
        >
          <Maximize2 size={16} />
        </button>
      </div>

      {/* Project Details */}
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>
          <MapPin size={14} color="var(--accent)" />
          <span>{project.location}</span>
          <span style={{ margin: '0 4px' }}>•</span>
          <Calendar size={14} color="var(--accent)" />
          <span>{project.year || '2025'}</span>
        </div>

        <h3
          style={{
            fontSize: '1.35rem',
            lineHeight: 1.25,
            marginBottom: '0.75rem',
            color: 'var(--primary)',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontSize: '0.92rem',
            color: 'var(--text)',
            lineHeight: 1.6,
            marginBottom: '1.25rem',
            flex: 1,
          }}
        >
          {project.description}
        </p>

        {/* Specs Tags */}
        {project.specs && project.specs.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.45rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            {project.specs.slice(0, 3).map((spec, i) => (
              <span
                key={i}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.2rem 0.6rem',
                  backgroundColor: 'var(--tint)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <Layers size={11} color="var(--accent)" />
                {spec}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
