import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const LightboxModal = () => {
  const { lightboxOpen, lightboxData, setLightboxIndex, closeLightbox } = useModal();
  const images = lightboxData.images || [];
  const hasMultiple = images.length > 1;
  const currentIndex = lightboxData.currentIndex || 0;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (hasMultiple && e.key === 'ArrowRight') setLightboxIndex(currentIndex + 1);
      if (hasMultiple && e.key === 'ArrowLeft') setLightboxIndex(currentIndex - 1);
    };
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, hasMultiple, currentIndex, setLightboxIndex]);

  if (!lightboxOpen) return null;

  return (
    <div
      className="lightbox-modal"
      onClick={closeLightbox}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        className="modal-close-btn"
        style={{
          position: 'absolute',
          top: '25px',
          right: '25px',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          color: 'var(--white)',
        }}
        onClick={closeLightbox}
        aria-label="Close preview"
      >
        <X size={22} />
      </button>

      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIndex(currentIndex - 1);
          }}
          aria-label="Previous image"
          style={{
            position: 'absolute',
            left: 'clamp(12px, 3vw, 32px)',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.18)',
            color: 'var(--white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(6px)',
            zIndex: 2,
          }}
        >
          <ChevronLeft size={24} />
        </button>
      )}

      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <img src={lightboxData.imageUrl} alt={lightboxData.caption || 'Enlarged project preview'} />
        {lightboxData.caption && (
          <div className="lightbox-caption">
            {lightboxData.caption}
            {hasMultiple && (
              <span style={{ marginLeft: '0.65rem', color: 'var(--accent)', fontWeight: 700 }}>
                ({currentIndex + 1} / {images.length})
              </span>
            )}
          </div>
        )}
      </div>

      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLightboxIndex(currentIndex + 1);
          }}
          aria-label="Next image"
          style={{
            position: 'absolute',
            right: 'clamp(12px, 3vw, 32px)',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.18)',
            color: 'var(--white)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(6px)',
            zIndex: 2,
          }}
        >
          <ChevronRight size={24} />
        </button>
      )}
    </div>
  );
};

export default LightboxModal;
