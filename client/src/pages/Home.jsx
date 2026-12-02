import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HardHat,
  Building2,
  Paintbrush,
  Sparkles,
  ArrowRight,
  Shield,
  Award,
  Clock,
  CheckCircle,
  Users,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import TestimonialSlider from '../components/TestimonialSlider';
import HeroSlider from '../components/HeroSlider';
import ClientsSection from '../components/ClientsSection';
import { useModal } from '../context/ModalContext';
import { api } from '../services/api';
import { fallbackProjects, fallbackTestimonials } from '../services/mockData';
import { DIVISIONS_META } from '../data/projects';

const DIVISION_ICONS = {
  construction: HardHat,
  interiors: Paintbrush,
  realtor: Building2,
  hospitality: Sparkles,
};

const Home = () => {
  const { openQuoteModal } = useModal();
  const location = useLocation();
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  // Counter animation state
  const [counts, setCounts] = useState({ years: 0, projects: 0, clients: 0, cities: 0 });

  useEffect(() => {
    if (location.hash === '#divisions') {
      const target = document.getElementById('divisions');
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    document.title = 'Anubhuti Group of Companies | Building Trust. Creating Spaces. Delivering Dreams.';

    const fetchData = async () => {
      try {
        const [projRes, testRes] = await Promise.all([
          api.getProjects({ limit: 6, featured: 'true' }),
          api.getTestimonials({}),
        ]);
        if (projRes && projRes.success && Array.isArray(projRes.data) && projRes.data.length > 0) {
          setFeaturedProjects(projRes.data);
        } else {
          setFeaturedProjects(fallbackProjects.filter((p) => p.isFeatured).slice(0, 6));
        }
        if (testRes && testRes.success && Array.isArray(testRes.data) && testRes.data.length > 0) {
          setTestimonials(testRes.data);
        } else {
          setTestimonials(fallbackTestimonials);
        }
      } catch (err) {
        console.error('Data fetch error:', err);
        setFeaturedProjects(fallbackProjects.filter((p) => p.isFeatured).slice(0, 6));
        setTestimonials(fallbackTestimonials);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    // Stats counter animation
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);

      setCounts({
        years: Math.round(18 * ease),
        projects: Math.round(350 * ease),
        clients: Math.round(2400 * ease),
        cities: Math.round(12 * ease),
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* =========================================================================
          1. FULL-SCREEN LUXURY HERO SLIDER (4 DIVISIONS)
          ========================================================================= */}
      <HeroSlider openQuoteModal={openQuoteModal} />

      {/* =========================================================================
          2. OUR DIVISIONS (4 CLICKABLE DIVISION PORTFOLIO CARDS)
          ========================================================================= */}
      <section className="section" id="divisions">
        <div className="container">
          <SectionHeading
            badge="Corporate Architecture"
            title="Our Divisions"
            subtitle="Select a division below to explore completed landmarks, ongoing projects, and signature developments across Anubhuti Group."
          />

          <div className="our-divisions-grid">
            {DIVISIONS_META.map((div) => {
              const IconComp = DIVISION_ICONS[div.key] || Building2;
              return (
                <Link
                  key={div.key}
                  to={div.path}
                  className="division-portal-card"
                  aria-label={`${div.name} — View Projects`}
                >
                  <img
                    src={div.heroImage}
                    alt={div.name}
                    loading="lazy"
                    decoding="async"
                    className="division-portal-bg"
                  />
                  <div className="division-portal-overlay" aria-hidden="true" />

                  <div className="division-portal-top">
                    <span className="division-portal-icon-wrap">
                      <IconComp size={20} color="var(--accent)" />
                    </span>
                    {div.comingSoon && (
                      <span className="badge hero-coming-soon-badge division-portal-coming-soon">
                        Coming Soon
                      </span>
                    )}
                  </div>

                  <div className="division-portal-bottom">
                    <h3 className="division-portal-title">{div.name}</h3>
                    <p className="division-portal-tagline">{div.tagline}</p>
                    <span className="division-portal-btn">
                      <span>View Projects</span>
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2B. OUR CLIENTS SECTION (JUST BELOW DIVISIONS)
          ========================================================================= */}
      <ClientsSection />

      {/* =========================================================================
          3. ANIMATED STATISTICS COUNTER STRIP
          ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--primary)',
          color: 'var(--white)',
          padding: '4.5rem 0',
          position: 'relative',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2.5rem',
              textAlign: 'center',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                {counts.years}+
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.2rem' }}>
                Years of Mastery
              </div>
              <div style={{ fontSize: '0.82rem', color: '#B4C0BA' }}>
                Proven civil execution [Sample metric]
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                {counts.projects}+
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.2rem' }}>
                Projects Delivered
              </div>
              <div style={{ fontSize: '0.82rem', color: '#B4C0BA' }}>
                Residential & Commercial [Sample metric]
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                {counts.clients.toLocaleString()}+
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.2rem' }}>
                Delighted Clients
              </div>
              <div style={{ fontSize: '0.82rem', color: '#B4C0BA' }}>
                Families and corporate entities
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  lineHeight: 1,
                  marginBottom: '0.5rem',
                }}
              >
                {counts.cities}+
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--white)', marginBottom: '0.2rem' }}>
                Operational Hubs
              </div>
              <div style={{ fontSize: '0.82rem', color: '#B4C0BA' }}>
                Delhi NCR & Tier-1 Metros [Sample metric]
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. WHY CHOOSE US (ARCHITECTURAL ADVANTAGES)
          ========================================================================= */}
      <section className="section section-white" id="why-choose-us">
        <div className="container">
          <SectionHeading
            badge="The Anubhuti Distinction"
            title="Engineering Integrity Meets Refined Aesthetics"
            subtitle="Our integrated multidisciplinary approach eliminates hand-off frictions between architects, civil contractors, realtors, and interior decorators."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--tint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0,
                }}
              >
                <Shield size={26} color="var(--accent)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: 'var(--primary)' }}>
                  Uncompromising Structural Quality
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.6 }}>
                  Strict adherence to IS 456 & IS 1893 seismic standards, certified grade FE 550D TMT reinforcement, and computer-verified cube compression test audits.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--tint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0,
                }}
              >
                <Clock size={26} color="var(--accent)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: 'var(--primary)' }}>
                  Guaranteed Handover Timelines
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.6 }}>
                  Detailed Gantt-chart milestones with daily photo reporting through our digital project tracking system, backed by contractual commitment.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--tint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0,
                }}
              >
                <Award size={26} color="var(--accent)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: 'var(--primary)' }}>
                  Transparent Bills of Quantities (BOQ)
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.6 }}>
                  Zero hidden escalations. Detailed itemized specifications for every brass hinge, conduit pipe, cubic meter of concrete, and square foot of marble.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--tint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0,
                }}
              >
                <CheckCircle size={26} color="var(--accent)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: 'var(--primary)' }}>
                  RERA Due-Diligence & Clean Titles
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.6 }}>
                  Our legal advisory wing verifies 30-year search titles, municipal zoning clearances, and encumbrance certificates prior to any real estate listing.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--tint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0,
                }}
              >
                <Users size={26} color="var(--accent)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: 'var(--primary)' }}>
                  Single-Point Accountability
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.6 }}>
                  A dedicated Senior Project Director supervises your engagement from soil testing to interior styling, eliminating inter-vendor conflicts.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--tint)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary)',
                  flexShrink: 0,
                }}
              >
                <Compass size={26} color="var(--accent)" />
              </div>
              <div>
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: 'var(--primary)' }}>
                  Sustainable Green Engineering
                </h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--text)', lineHeight: 1.6 }}>
                  Integration of solar microgrids, rainwater harvesting percolation pits, and low-VOC non-toxic materials for lasting ecological living.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. FEATURED LANDMARK PROJECTS
          ========================================================================= */}
      <section className="section" id="featured-projects">
        <div className="container">
          <SectionHeading
            badge="Portfolio Gallery"
            title="Featured Landmarks & Curated Work"
            subtitle="Explore our civil construction structures and bespoke interior living spaces executed across Delhi-NCR and metropolitan hubs."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '2rem',
              marginBottom: '3rem',
            }}
          >
            {featuredProjects.slice(0, 6).map((proj) => (
              <ProjectCard key={proj._id} project={proj} />
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/construction" className="btn btn-outline btn-lg">
              <span>View Construction Projects</span>
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/interiors" className="btn btn-primary btn-lg">
              <span>View Interior Portfolio</span>
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/realtor" className="btn btn-gold btn-lg">
              <span>View Realtor Properties</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. TESTIMONIALS SLIDER
          ========================================================================= */}
      <section className="section section-white" id="testimonials">
        <div className="container">
          <SectionHeading
            badge="Client Voices"
            title="Words of Appreciation"
            subtitle="Read reflections from property owners, institutional corporate clients, and residents who entrusted their spaces to Anubhuti Group."
          />

          <TestimonialSlider testimonials={testimonials} />
        </div>
      </section>

      {/* =========================================================================
          7. FINAL LUXURY CALL TO ACTION BANNER
          ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--primary)',
          color: 'var(--white)',
          padding: '5.5rem 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `radial-gradient(circle at 80% 50%, rgba(184, 147, 90, 0.25) 0%, transparent 60%)`,
            zIndex: 1,
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '820px' }}>
          <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
            Begin Your Journey
          </span>
          <h2
            style={{
              color: 'var(--white)',
              fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
              lineHeight: 1.2,
              marginBottom: '1.25rem',
            }}
          >
            Ready to Build Your Architectural Vision or Acquire Prime Real Estate?
          </h2>
          <p
            style={{
              color: '#D1DAD5',
              fontSize: '1.1rem',
              lineHeight: 1.65,
              marginBottom: '2.5rem',
            }}
          >
            Speak directly with our engineering directors and senior property advisors. We provide comprehensive civil feasibility, legal title verification, and custom 3D architectural renders.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <button
              type="button"
              className="btn btn-gold btn-lg"
              onClick={() => openQuoteModal('General')}
            >
              <span>Schedule Executive Consultation</span>
              <ArrowRight size={18} />
            </button>
            <Link to="/about-contact" className="btn btn-outline-white btn-lg">
              <span>Contact Branch Offices</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

