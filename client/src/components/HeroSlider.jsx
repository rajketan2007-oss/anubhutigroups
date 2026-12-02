import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'construction',
    division: 'Anubhuti Construction',
    headingPrimary: 'Building Trust.',
    headingAccent: 'Strong Foundations.',
    description:
      'Landmark civil infrastructure delivered with precision, safety and on-time execution.',
    image: '/images/hero/construction.webp',
    imageAlt: 'Modern high-rise glass tower construction site by Anubhuti Construction',
    imagePosition: 'center center',
    modalDivision: 'Construction',
    exploreHref: '/construction',
    isExternalHash: false,
    comingSoon: false,
  },
  {
    id: 'realtor',
    division: 'Anubhuti Realtor',
    headingPrimary: 'Creating Spaces.',
    headingAccent: 'Finding Homes.',
    description:
      'Verified premium properties and transparent guidance for buyers, sellers and investors.',
    image: '/images/hero/realtor.webp',
    imageAlt: 'Premium luxury residential villa exterior by Anubhuti Realtor',
    imagePosition: 'center center',
    modalDivision: 'Realtor',
    exploreHref: '/realtor',
    isExternalHash: false,
    comingSoon: false,
  },
  {
    id: 'interiors',
    division: 'Anubhuti Interiors',
    headingPrimary: 'Designing Interiors.',
    headingAccent: 'Delivering Dreams.',
    description:
      'Bespoke turnkey interior spaces, from concept and design to the final finishing touch.',
    image: '/images/hero/interiors.webp',
    imageAlt: 'Elegant luxury modern interior lounge designed by Anubhuti Interiors',
    imagePosition: 'center 62%',
    modalDivision: 'Interiors',
    exploreHref: '/interiors',
    isExternalHash: false,
    comingSoon: false,
  },
  {
    id: 'hospitality',
    division: 'Anubhuti World Class Hospitality',
    headingPrimary: 'A New Standard',
    headingAccent: 'of Hospitality.',
    description:
      'Something exceptional is on its way. Anubhuti Hospitality will bring world-class comfort and service. Stay tuned.',
    image: '/images/hero/hospitality.webp',
    imageAlt: 'Refined hotel suite corridor for upcoming Anubhuti World Class Hospitality',
    imagePosition: 'center center',
    modalDivision: 'General',
    exploreHref: '#divisions',
    isExternalHash: true,
    comingSoon: true,
  },
];

const AUTOPLAY_INTERVAL_MS = 1600;

const HeroSlider = ({ openQuoteModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);

  const totalSlides = HERO_SLIDES.length;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isHovered || isTouching || isFocusWithin || prefersReducedMotion) {
      return undefined;
    }
    const timer = setInterval(nextSlide, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isHovered, isTouching, isFocusWithin, prefersReducedMotion, nextSlide, activeIndex]);

  const handleTouchStart = (e) => {
    setIsTouching(true);
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    const deltaX = touchStartX.current - touchEndX.current;
    const deltaY = touchStartY.current - touchEndY.current;

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    setIsTouching(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  return (
    <section
      className="hero-slider-section"
      aria-roledescription="carousel"
      aria-label="Anubhuti Group Divisions Showcase"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocusWithin(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
    >
      <div className="hero-slides-grid">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const HeadingTag = index === 0 ? 'h1' : 'h2';

          return (
            <div
              key={slide.id}
              className={`hero-slide ${isActive ? 'is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${totalSlides}: ${slide.division}`}
              aria-hidden={!isActive}
            >
              {/* Full-Bleed Division Background Image */}
              <img
                src={slide.image}
                alt={slide.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                decoding={index === 0 ? 'sync' : 'async'}
                className="hero-slide-bg-img"
                style={{ objectPosition: slide.imagePosition }}
              />

              {/* Dark Green Gradient Overlay */}
              <div className="hero-slide-overlay" aria-hidden="true" />

              {/* Slide Content */}
              <div className="container hero-slide-container">
                <div className="hero-slide-content">
                  <div className="hero-slide-labels">
                    <span className="badge badge-gold hero-division-badge">
                      {slide.division}
                    </span>
                    {slide.comingSoon && (
                      <span className="badge hero-coming-soon-badge">
                        <Sparkles size={12} />
                        <span>COMING SOON</span>
                      </span>
                    )}
                  </div>

                  <HeadingTag className="hero-slide-heading">
                    {slide.headingPrimary}{' '}
                    <br className="hero-heading-break" />
                    <span className="hero-slide-heading-accent">{slide.headingAccent}</span>
                  </HeadingTag>

                  <p className="hero-slide-description">{slide.description}</p>

                  <div className="hero-cta-group">
                    <button
                      type="button"
                      className="btn btn-gold btn-lg"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => openQuoteModal(slide.modalDivision)}
                    >
                      <span>Request a Consultation</span>
                      <ArrowRight size={18} />
                    </button>

                    {slide.isExternalHash ? (
                      <a
                        href={slide.exploreHref}
                        className="btn btn-outline-white btn-lg"
                        tabIndex={isActive ? 0 : -1}
                      >
                        <span>Explore Divisions</span>
                      </a>
                    ) : (
                      <Link
                        to={slide.exploreHref}
                        className="btn btn-outline-white btn-lg"
                        tabIndex={isActive ? 0 : -1}
                      >
                        <span>Explore Divisions</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Slider Navigation Controls (Safe from WhatsApp Button) */}
      <div className="hero-slider-controls">
        <div className="container hero-slider-controls-inner">
          {/* Numbered / Dot Indicators */}
          <div className="hero-slider-dots" role="tablist" aria-label="Select division slide">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to slide ${index + 1}: ${slide.division}`}
                  className={`hero-slider-dot ${isActive ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                >
                  <span className="hero-dot-number">0{index + 1}</span>
                  <span className="hero-dot-bar" />
                </button>
              );
            })}
          </div>

          {/* Prev / Next Arrows */}
          <div className="hero-slider-arrows">
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="hero-arrow-btn"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
