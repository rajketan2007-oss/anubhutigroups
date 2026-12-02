import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BedDouble,
  Utensils,
  Users,
  ShieldCheck,
  Clock,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  HeartHandshake,
  Building2,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import ContactForm from '../components/ContactForm';
import { useModal } from '../context/ModalContext';

const HOSPITALITY_SLIDES = [
  {
    id: 'suites',
    label: 'Anubhuti World Class Hospitality',
    headingPrimary: 'A New Standard',
    headingAccent: 'of Hospitality.',
    description:
      'Something exceptional is on its way. Anubhuti Hospitality will bring world-class comfort, refined architecture, and signature service.',
    image: '/images/hero/hospitality.webp',
    imageAlt: 'Signature luxury hotel corridor and suites for Anubhuti World Class Hospitality',
    imagePosition: 'center center',
  },
  {
    id: 'resort-retreats',
    label: 'Heritage Resort Stays',
    headingPrimary: 'Sanctuaries of Warmth',
    headingAccent: '& Timeless Luxury.',
    description:
      'Boutique resort sanctuaries blending heritage arches, illuminated landscaped courtyards, and serene private villas.',
    image: '/images/realtor/heritage-resort-villa-night.jpg',
    imageAlt: 'Evening illuminated luxury heritage resort villa facade',
    imagePosition: 'center center',
  },
  {
    id: 'lounges',
    label: 'Executive Lounges & Concierge',
    headingPrimary: 'Crafted Spaces for',
    headingAccent: 'Discerning Guests.',
    description:
      'Curated welcome lounges, private member salons, and attentive white-glove concierge experiences tailored for global travelers.',
    image: '/images/interiors/luxury-executive-lounge.jpg',
    imageAlt: 'Luxury marble executive hospitality lounge and seating area',
    imagePosition: 'center 62%',
  },
  {
    id: 'banquets',
    label: 'Fine Dining & Grand Banquets',
    headingPrimary: 'Elevated Venues &',
    headingAccent: 'Memorable Gatherings.',
    description:
      'Grand architectural atriums, contemporary dining venues, and poolside pavilions designed for milestone celebrations and retreats.',
    image: '/images/interiors/grand-atrium-lobby.jpg',
    imageAlt: 'Grand double-height hospitality atrium lobby and lounge',
    imagePosition: 'center 55%',
  },
];

const AUTOPLAY_INTERVAL_MS = 1600;

const Hospitality = () => {
  const { openQuoteModal } = useModal();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouching, setIsTouching] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const touchEndY = useRef(0);

  const totalSlides = HOSPITALITY_SLIDES.length;

  useEffect(() => {
    document.title = 'Anubhuti World Class Hospitality (Coming Soon) | Anubhuti Group';
    window.scrollTo(0, 0);
  }, []);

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
      if (deltaX > 0) nextSlide();
      else prevSlide();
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

  const pillars = [
    {
      icon: BedDouble,
      title: 'Boutique Suites & Luxury Stays',
      desc: 'Sound-insulated luxury guest suites crafted with bespoke timber millwork, plush bedding, and smart ambient climate control.',
    },
    {
      icon: Building2,
      title: 'Resort & Heritage Sanctuaries',
      desc: 'Tranquil resort estates featuring landscaped gardens, poolside cabanas, and serene architecture tailored for restful escapes.',
    },
    {
      icon: Utensils,
      title: 'Curated Dining & Executive Lounges',
      desc: 'Signature culinary destinations, private business lounges, and refined café lounges designed for corporate and leisure guests.',
    },
    {
      icon: Users,
      title: 'Grand Banquets & Event Venues',
      desc: 'Acoustic convention auditoriums, pillarless celebration halls, and open-air lawns built for unforgettable occasions.',
    },
    {
      icon: HeartHandshake,
      title: 'White-Glove Concierge',
      desc: 'Personalized guest hospitality from private airport transfers and curated itineraries to seamless 24/7 in-suite assistance.',
    },
    {
      icon: ShieldCheck,
      title: 'Anubhuti Design & Build Legacy',
      desc: 'Backed by the civil engineering precision of Anubhuti Construction and the bespoke aesthetic mastery of Anubhuti Interiors.',
    },
  ];

  const faqs = [
    {
      question: 'When is Anubhuti World Class Hospitality launching?',
      answer:
        'Our flagship hospitality properties and boutique resort retreats are currently in pre-launch development across Kolkata and Durgapur. Pre-register below or reach out via WhatsApp to receive official launch announcements.',
    },
    {
      question: 'Will Anubhuti Hospitality offer corporate retreats and banquet bookings?',
      answer:
        'Yes. Our upcoming properties are being engineered with dedicated executive boardrooms, convention halls, poolside event lawns, and luxury suite blocks for corporate summits and private celebrations.',
    },
    {
      question: 'Can investors or hospitality partners collaborate ahead of launch?',
      answer:
        'Yes. We welcome strategic hospitality partnerships, institutional corporate tie-ups, and vendor enquiries. Please submit the pre-launch enquiry form below or call +91 7908880693.',
    },
  ];

  return (
    <div>
      {/* =========================================================================
          1. AUTO-PLAYING HOSPITALITY HERO SLIDER
          ========================================================================= */}
      <section
        className="hero-slider-section"
        aria-roledescription="carousel"
        aria-label="Anubhuti World Class Hospitality Showcase"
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
          {HOSPITALITY_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            const HeadingTag = index === 0 ? 'h1' : 'h2';

            return (
              <div
                key={slide.id}
                className={`hero-slide ${isActive ? 'is-active' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${totalSlides}: ${slide.label}`}
                aria-hidden={!isActive}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding={index === 0 ? 'sync' : 'async'}
                  className="hero-slide-bg-img"
                  style={{ objectPosition: slide.imagePosition }}
                />
                <div className="hero-slide-overlay" aria-hidden="true" />

                <div className="container hero-slide-container">
                  <div className="hero-slide-content">
                    <div className="hero-slide-labels">
                      <span className="badge badge-gold hero-division-badge">
                        {slide.label}
                      </span>
                      <span className="badge hero-coming-soon-badge">
                        <Sparkles size={12} />
                        <span>COMING SOON</span>
                      </span>
                    </div>

                    <HeadingTag className="hero-slide-heading">
                      {slide.headingPrimary} <br className="hero-heading-break" />
                      <span className="hero-slide-heading-accent">{slide.headingAccent}</span>
                    </HeadingTag>

                    <p className="hero-slide-description">{slide.description}</p>

                    <div className="hero-cta-group">
                      <button
                        type="button"
                        className="btn btn-gold btn-lg"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => openQuoteModal('General')}
                      >
                        <span>Pre-Launch Enquiry</span>
                        <ArrowRight size={18} />
                      </button>

                      <a
                        href="#hospitality-vision"
                        className="btn btn-outline-white btn-lg"
                        tabIndex={isActive ? 0 : -1}
                      >
                        <span>Explore Vision</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Slider Navigation Controls */}
        <div className="hero-slider-controls">
          <div className="container hero-slider-controls-inner">
            <div className="hero-slider-dots" role="tablist" aria-label="Select hospitality slide">
              {HOSPITALITY_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${index + 1}: ${slide.label}`}
                    className={`hero-slider-dot ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="hero-dot-number">0{index + 1}</span>
                    <span className="hero-dot-bar" />
                  </button>
                );
              })}
            </div>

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

      {/* =========================================================================
          2. COMING SOON PREVIEW SHOWCASE
          ========================================================================= */}
      <section className="section section-white" id="hospitality-vision">
        <div className="container">
          <SectionHeading
            badge="Coming Soon • Signature Destinations"
            badgeClass="badge-gold"
            title="Crafting Unforgettable Guest Experiences"
            subtitle="Designed in-house by Anubhuti Construction and Anubhuti Interiors, our upcoming hospitality destinations set a refined benchmark in comfort, calm, and architectural grace."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
              marginBottom: '2.5rem',
            }}
          >
            <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: '270px', overflow: 'hidden' }}>
                <img
                  src="/images/realtor/heritage-resort-villa-night.jpg"
                  alt="Anubhuti Heritage Boutique Resort - Kolkata"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  className="badge badge-gold"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    margin: 0,
                    backgroundColor: 'var(--accent)',
                    color: 'var(--primary)',
                    fontWeight: 800,
                  }}
                >
                  COMING SOON
                </span>
              </div>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>
                  <MapPin size={15} color="var(--accent)" />
                  <span>Salt Lake Sector 5, Kolkata</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>
                  Anubhuti Heritage Boutique Hotel & Suites
                </h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--text)', lineHeight: 1.65, margin: 0 }}>
                  Curated luxury suites, private executive lounges, fine-dining courtyard restaurant, and seamless access to Kolkata’s prime business district.
                </p>
              </div>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ position: 'relative', height: '270px', overflow: 'hidden' }}>
                <img
                  src="/images/realtor/resort-estate-aerial-pool.jpg"
                  alt="Anubhuti Grand Palm Resort Sanctuary - Durgapur"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  className="badge badge-gold"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    margin: 0,
                    backgroundColor: 'var(--accent)',
                    color: 'var(--primary)',
                    fontWeight: 800,
                  }}
                >
                  COMING SOON
                </span>
              </div>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '0.5rem' }}>
                  <MapPin size={15} color="var(--accent)" />
                  <span>Sepco, Durgapur</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>
                  The Grand Palm Resort & Wellness Retreat
                </h3>
                <p style={{ fontSize: '0.94rem', color: 'var(--text)', lineHeight: 1.65, margin: 0 }}>
                  Expansive gated resort sanctuary featuring an azure swimming pool, poolside celebration pavilions, and lush botanical walkways.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. SIX HOSPITALITY PILLARS
          ========================================================================= */}
      <section className="section" id="hospitality-pillars">
        <div className="container">
          <SectionHeading
            badge="Guest Experience"
            title="The Pillars of Anubhuti Hospitality"
            subtitle="Every touchpoint is thoughtfully planned to balance architectural elegance with effortless comfort."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '2rem',
            }}
          >
            {pillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="card"
                  style={{
                    padding: '2.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: 'var(--surface)',
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--tint)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <IconComp size={26} color="var(--accent)" />
                  </div>
                  <h3 style={{ fontSize: '1.35rem', color: 'var(--primary)', marginBottom: '0.65rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--text)', fontSize: '0.94rem', lineHeight: 1.65, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. PRE-LAUNCH ADVISORY & PARTNER STRIP
          ========================================================================= */}
      <section className="section section-dark">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '2rem',
            }}
          >
            <div style={{ maxWidth: '660px' }}>
              <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                <Clock size={13} />
                <span>Launching Soon</span>
              </span>
              <h2 style={{ color: 'var(--white)', fontSize: 'clamp(1.9rem, 3.5vw, 2.7rem)', marginBottom: '0.75rem' }}>
                Stay Connected for Pre-Launch Updates & Corporate Tie-Ups
              </h2>
              <p style={{ color: '#D1DAD5', fontSize: '0.98rem', lineHeight: 1.65, margin: 0 }}>
                Connect directly with our hospitality development team in Kolkata and Durgapur for early announcements, corporate partnerships, or event previews.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a
                href="https://wa.me/917908880693?text=Hello%20Anubhuti%20Group,%20I%20would%20like%20to%20know%20more%20about%20Anubhuti%20World%20Class%20Hospitality."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-lg"
              >
                <MessageCircle size={18} />
                <span>WhatsApp Desk</span>
              </a>
              <a href="tel:+917908880693" className="btn btn-outline-white btn-lg">
                <Phone size={18} />
                <span>+91 7908880693</span>
              </a>
              <a href="mailto:anubhutigroup@gmail.com" className="btn btn-outline-white btn-lg">
                <Mail size={18} />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. FAQS
          ========================================================================= */}
      <section className="section section-white" id="hospitality-faq">
        <div className="container">
          <SectionHeading
            badge="Pre-Launch Information"
            title="Hospitality Frequently Asked Questions"
            subtitle="Key details on our upcoming hospitality launch, event facilities, and strategic partnerships."
          />

          <FAQAccordion items={faqs} />
        </div>
      </section>

      {/* =========================================================================
          6. PRE-LAUNCH ENQUIRY FORM
          ========================================================================= */}
      <section className="section" id="hospitality-enquiry">
        <div className="container" style={{ maxWidth: '850px' }}>
          <SectionHeading
            badge="Stay Tuned"
            title="Register for Hospitality Updates"
            subtitle="Leave your contact details for VIP launch invitations, corporate hospitality packages, or collaboration enquiries."
          />

          <ContactForm
            defaultDivision="General"
            source="Hospitality Pre-Launch Form"
            title="Hospitality Pre-Launch & Partner Enquiry"
            subtitle="Our hospitality leadership team will respond within 24 business hours."
          />
        </div>
      </section>
    </div>
  );
};

export default Hospitality;
