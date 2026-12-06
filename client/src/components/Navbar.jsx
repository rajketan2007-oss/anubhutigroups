import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  X,
  ArrowUpRight,
  ShieldCheck,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import {
  COMPANY_CONTACT,
  COMPANY_PROFILE,
  DIVISIONS_META,
  buildWhatsAppUrl,
} from '../data/company';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const { openQuoteModal } = useModal();
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Touch swipe tracking for mobile drawer
  const touchStartX = useRef(0);
  const touchCurrentX = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDivisionsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setDivisionsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Lock body scroll when drawer is open on mobile
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  // Close drawer & dropdown on route change
  useEffect(() => {
    setDrawerOpen(false);
    setDivisionsOpen(false);
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchCurrentX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchCurrentX.current - touchStartX.current > 50 && touchStartX.current > 0) {
      setDrawerOpen(false);
    }
    touchStartX.current = 0;
    touchCurrentX.current = 0;
  };

  const divisionLinks = DIVISIONS_META.map((d) => ({
    name: d.shortName,
    path: d.path,
    comingSoon: d.comingSoon,
  }));

  const isDivisionActive = divisionLinks.some((d) => location.pathname === d.path);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Construction', path: '/construction' },
    { name: 'Realtor', path: '/realtor' },
    { name: 'Interiors', path: '/interiors' },
    { name: 'About & Contact', path: '/about-contact' },
  ];

  return (
    <>
      {/* Top Informational Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-contacts">
            <span className="top-bar-item">
              <Phone size={13} color="var(--accent)" />
              <a href={COMPANY_CONTACT.primaryPhone.href}>
                {COMPANY_CONTACT.primaryPhone.display}
              </a>
            </span>
            <span className="top-bar-item">
              <Mail size={13} color="var(--accent)" />
              <a href={COMPANY_CONTACT.primaryEmail.href}>
                {COMPANY_CONTACT.primaryEmail.display}
              </a>
            </span>
            <span className="top-bar-item">
              <MapPin size={13} color="var(--accent)" />
              <span>Durgapur (Regd. &amp; Corr.) • Kolkata Office</span>
            </span>
          </div>
          <div className="top-bar-social">
            {COMPANY_CONTACT.socialLinks
              .filter((s) => Boolean(s.url))
              .map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={13} /> {COMPANY_PROFILE.tagline}
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar">
          {/* Brand Logo */}
          <Link to="/" className="brand-logo" aria-label={`${COMPANY_PROFILE.groupName} Home`}>
            <div className="brand-symbol">A</div>
            <div className="brand-text">
              <span className="brand-title">ANUBHUTI GROUP</span>
              <span className="brand-subtitle">CONSTRUCTION • REALTOR • INTERIORS</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="nav-links">
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              end
            >
              Home
            </NavLink>

            {/* Divisions Dropdown */}
            <div
              className={`nav-dropdown ${divisionsOpen ? 'open' : ''}`}
              ref={dropdownRef}
              onMouseEnter={() => setDivisionsOpen(true)}
              onMouseLeave={() => setDivisionsOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-dropdown-trigger ${isDivisionActive ? 'active' : ''}`}
                aria-expanded={divisionsOpen}
                aria-haspopup="menu"
                onClick={() => setDivisionsOpen((prev) => !prev)}
              >
                <span>Divisions</span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: divisionsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>

              <div className="nav-dropdown-menu" role="menu" aria-label="Anubhuti Group Divisions">
                {divisionLinks.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    role="menuitem"
                    className={({ isActive }) => `nav-dropdown-item ${isActive ? 'active' : ''}`}
                    onClick={() => setDivisionsOpen(false)}
                  >
                    <span>{item.name}</span>
                    {item.comingSoon && (
                      <span className="nav-dropdown-pill">Coming Soon</span>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>

            {navItems
              .filter((item) => item.path !== '/')
              .map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {item.name}
                </NavLink>
              ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => openQuoteModal('General')}
            >
              <span>Get a Quote</span>
              <ArrowUpRight size={15} />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className={`nav-toggle ${drawerOpen ? 'open' : ''}`}
              onClick={() => setDrawerOpen(!drawerOpen)}
              aria-label="Toggle navigation menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-nav-backdrop ${drawerOpen ? 'active' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />

      {/* Mobile Drawer */}
      <aside
        className={`mobile-nav-drawer ${drawerOpen ? 'active' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="mobile-drawer-header">
          <div className="brand-logo">
            <div className="brand-symbol" style={{ width: '38px', height: '38px', minWidth: '38px', minHeight: '38px', fontSize: '1.4rem', borderRadius: '8px' }}>A</div>
            <div className="brand-text">
              <span className="brand-title" style={{ fontSize: '1.15rem', whiteSpace: 'nowrap' }}>ANUBHUTI GROUP</span>
              <span className="brand-subtitle" style={{ fontSize: '0.6rem', whiteSpace: 'nowrap' }}>CONSTRUCTION • REALTOR • INTERIORS</span>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            style={{ position: 'static', width: '40px', height: '40px' }}
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation drawer"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-menu-links">
          <NavLink
            to="/"
            className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
            end
          >
            <span>Home</span>
            <ArrowUpRight size={16} color="var(--accent)" />
          </NavLink>

          <div className="mobile-menu-group-label">Divisions</div>
          {divisionLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `mobile-menu-link mobile-menu-sublink ${isActive ? 'active' : ''}`}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>{item.name}</span>
                {item.comingSoon && (
                  <span className="nav-dropdown-pill">Soon</span>
                )}
              </span>
              <ArrowUpRight size={16} color="var(--accent)" />
            </NavLink>
          ))}

          <NavLink
            to="/about-contact"
            className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
          >
            <span>About & Contact</span>
            <ArrowUpRight size={16} color="var(--accent)" />
          </NavLink>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-gold btn-lg"
            style={{ width: '100%', minHeight: '48px' }}
            onClick={() => {
              setDrawerOpen(false);
              openQuoteModal('General');
            }}
          >
            Request Project Consultation
          </button>

          {/* Quick Contact Touch Links */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.25rem' }}>
            <a
              href={COMPANY_CONTACT.primaryPhone.href}
              className="btn btn-soft btn-sm"
              style={{ minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.85rem' }}
            >
              <Phone size={15} color="var(--accent)" />
              <span>Call Us</span>
            </a>
            <a
              href={buildWhatsAppUrl('Hello Anubhuti Group, I would like to inquire about your services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-soft btn-sm"
              style={{ minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.85rem' }}
            >
              <MessageCircle size={15} color="var(--whatsapp)" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div style={{ fontSize: '0.78rem', color: 'var(--muted)', textAlign: 'center', marginTop: '0.5rem' }}>
            Durgapur (SEPCO Township) • Kolkata (Koikhali) • Est. {COMPANY_PROFILE.establishedYear}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
