import React, { useState, useEffect, useRef } from 'react';
import { Building2 } from 'lucide-react';
import { availableClientLogos } from 'virtual:client-logos';
import SectionHeading from './SectionHeading';
import { CORE_CLIENTS } from '../data/company';

const resolveClientLogo = (client) => {
  const candidates = [client.logo, client.fallbackLogo].filter(Boolean);
  for (const src of candidates) {
    if (
      (!src.startsWith('/assets/clients/') && !src.startsWith('/images/clients/')) ||
      availableClientLogos.includes(src)
    ) {
      return src;
    }
  }
  return null;
};

const getInitials = (name = '') => {
  const parenMatch = name.match(/\(([A-Z0-9-]{2,8})\)/);
  if (parenMatch) return parenMatch[1];

  const firstToken = name.trim().split(/[\s-]+/)[0];
  if (firstToken && /^[A-Z0-9]{2,6}$/.test(firstToken)) {
    return firstToken.slice(0, 5);
  }

  const words = name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 5).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
};

const ClientCard = ({ client, isSingle = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedLogo = resolveClientLogo(client);
  const showTextTile = !resolvedLogo || imgFailed;

  const cardInner = (
    <div className="client-card-inner">
      <div className="client-logo-box">
        {showTextTile ? (
          <div className="client-logo-placeholder client-logo-text-tile" aria-hidden="true">
            <span className="client-tile-monogram">{getInitials(client.name)}</span>
          </div>
        ) : (
          <img
            src={resolvedLogo}
            alt={`${client.name} logo`}
            loading="lazy"
            decoding="async"
            className="client-logo-img"
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
      <span className="client-card-name">{client.name}</span>
    </div>
  );

  const cardClass = `client-card ${isSingle ? 'client-card-single' : ''}`;

  if (client.link) {
    return (
      <a
        href={client.link}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
        aria-label={`Visit ${client.name}`}
      >
        {cardInner}
      </a>
    );
  }

  return (
    <div className={cardClass} aria-label={client.name}>
      {cardInner}
    </div>
  );
};

const ClientsSection = ({
  clients = CORE_CLIENTS,
  projectClients = [],
  badge = 'Trusted Partnerships',
  title = 'Our Clients',
  subtitle = 'Serving leading public-sector undertakings, nationalised banks, statutory institutions, and private developers across India.',
  bgClass = 'section-white',
  layout = 'marquee',
}) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!clients || clients.length === 0) {
    return null;
  }

  const isSingleClient = clients.length === 1;
  const marqueeClients = clients.length < 6 ? [...clients, ...clients] : clients;

  return (
    <section
      ref={sectionRef}
      id="clients"
      className={`section ${bgClass} clients-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="our-clients-heading"
    >
      <div className="container">
        <SectionHeading badge={badge} title={title} subtitle={subtitle} />

        {layout === 'grid' ? (
          <div className="clients-uniform-grid" aria-label="Client directory">
            {clients.map((client, idx) => (
              <ClientCard client={client} key={`${client.id || client.name}-${idx}`} />
            ))}
          </div>
        ) : isSingleClient ? (
          <div className="clients-single-wrap">
            <ClientCard client={clients[0]} isSingle={true} />
          </div>
        ) : (
          <div className="clients-strip-viewport" aria-label="Client logos">
            <div className="clients-strip-track">
              {marqueeClients.map((client, idx) => (
                <div className="clients-strip-item" key={`${client.id || client.name}-a-${idx}`}>
                  <ClientCard client={client} />
                </div>
              ))}
              {marqueeClients.map((client, idx) => (
                <div
                  className="clients-strip-item clients-strip-clone"
                  key={`${client.id || client.name}-b-${idx}`}
                  aria-hidden="true"
                >
                  <ClientCard client={client} />
                </div>
              ))}
            </div>
          </div>
        )}

        {projectClients && projectClients.length > 0 && (
          <div className="project-clients-subblock">
            <div className="project-clients-label">
              <Building2 size={15} color="var(--accent)" />
              <span>Project Clients &amp; Commissioning Authorities</span>
            </div>
            <div className="project-clients-pills">
              {projectClients.map((pc) => (
                <span key={pc.id || pc.name} className="project-client-pill">
                  {pc.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ClientsSection;
