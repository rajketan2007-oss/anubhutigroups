import React, { useState, useEffect, useRef } from 'react';
import { Landmark } from 'lucide-react';
import { availableClientLogos } from 'virtual:client-logos';
import SectionHeading from './SectionHeading';
import { CLIENTS } from '../config/clients';

const resolveClientLogo = (client) => {
  const candidates = [client.logo, client.fallbackLogo].filter(Boolean);
  for (const src of candidates) {
    if (!src.startsWith('/assets/clients/') || availableClientLogos.includes(src)) {
      return src;
    }
  }
  return null;
};

const ClientCard = ({ client, isSingle = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedLogo = resolveClientLogo(client);
  const showPlaceholder = !resolvedLogo || imgFailed;

  const cardInner = (
    <div className="client-card-inner">
      <div className="client-logo-box">
        {showPlaceholder ? (
          <div className="client-logo-placeholder" aria-hidden="true">
            <Landmark size={24} className="client-placeholder-icon" />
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

const ClientsSection = ({ clients = CLIENTS, bgClass = 'section-white' }) => {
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!clients || clients.length === 0) {
    return null;
  }

  const isSingleClient = clients.length === 1;

  return (
    <section
      ref={sectionRef}
      id="clients"
      className={`section ${bgClass} clients-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="our-clients-heading"
    >
      <div className="container">
        <SectionHeading
          badge="Trusted Partnerships"
          title="Our Clients"
          subtitle="Proudly serving esteemed public-sector banks, statutory institutions, corporate leaders, and private patrons across India."
        />

        {isSingleClient ? (
          <div className="clients-single-wrap">
            <ClientCard client={clients[0]} isSingle={true} />
          </div>
        ) : (
          <div className="clients-strip-viewport" aria-label="Client logos">
            <div className="clients-strip-track">
              {clients.map((client, idx) => (
                <div className="clients-strip-item" key={`${client.id || client.name}-a-${idx}`}>
                  <ClientCard client={client} />
                </div>
              ))}
              {clients.map((client, idx) => (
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
      </div>
    </section>
  );
};

export default ClientsSection;
