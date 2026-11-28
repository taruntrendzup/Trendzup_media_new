import { useEffect, useRef } from 'react';
import './Service.css';

const services = [
  {
    title: 'Digital Marketing',
    description:
      'We design and engineer scalable digital platforms that support business growth—from high-performing marketing websites to complex enterprise applications.',
    areas: [
      'SEO- Search Engine Marketing',
      'Social Media Marketing & Management',
      'SEM- Search Engine Marketing',
      'Analytics and Campaign Reporting',
      'Influencer, Affiliate & Reputation Marketing',
      'WhatsApp Business and E-Mail Marketing',
      'Content, Creative & Video Marketing',
    ],
    theme: 'light',
  },
  {
    title: 'Traditional Marketing',
    description:
      'We create intuitive digital experiences and scalable design systems that improve usability, consistency, and delivery across products and platforms.',
    areas: [
      'Outdoor & Transit Advertising',
      'Radio, TV & Cinema Advertising',
      'Print Advertising',
      'Retail & In-store Promotion',
      'Brochure, Flyers & Postal Marketing',
      'Sponsorship & Partnership',
    ],
    theme: 'yellow',
  },
  {
    title: 'IT Design & Development',
    description:
      'We build fast, accessible front-end experiences that bring your designs to life across every screen and platform.',
    areas: [
      'Website Design/Development',
      'Mobile App Development',
      'Custom Software Development',
      'UI/UX Design',
      'IT Solution & Consulting',
      'API & System Integration',
      'Database Design & Development',
    ],
    theme: 'dark',
  },
];

const setButtonFillOrigin = (event) => {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--origin-x', `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty('--origin-y', `${event.clientY - bounds.top}px`);
};

const createSlug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const renderLiftLabel = (label) => (
  <span className="service-lift-label" aria-hidden="true">
    {[...label].map((letter, index) => (
      <span className="service-lift-letter" key={`${letter}-${index}`}>
        <span style={{ transitionDelay: `${index * 24}ms` }}>{letter}</span>
        <span aria-hidden="true" style={{ transitionDelay: `${index * 24}ms` }}>
          {letter}
        </span>
      </span>
    ))}
  </span>
);

function Service() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const revealElements = Array.from(section.querySelectorAll('.service-reveal'));

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    section.classList.add('services-reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="services-section"
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
    >
      <div className="services-content">
        <div className="services-intro">
          <h2 className="services-heading service-reveal" id="services-heading">
            Capabilities
            <br />
            that scale
            <br />
            with your team
          </h2>
          <p className="services-summary service-reveal">
            From digital strategy and UX to engineering, AI, performance, and long-term support,
            we help agencies and organizations deliver digital experiences that scale
          </p>
        </div>

        <div className="service-stack">
          {services.map((service, index) => (
            <article
              className={`service-card service-card-${service.theme}`}
              style={{ '--card-offset': `${index * 18}px` }}
              key={service.title}
              aria-labelledby={`service-title-${index + 1}`}
            >
              <h3
                className="service-title service-reveal"
                id={`service-title-${index + 1}`}
              >
                <a
                  className="service-page-link"
                  href={`/services/${createSlug(service.title)}`}
                  aria-label={service.title}
                >
                  {renderLiftLabel(service.title)}
                </a>
              </h3>
              <a
                className="service-arrow-button"
                onPointerEnter={setButtonFillOrigin}
                href={`/services/${createSlug(service.title)}`}
                aria-label={`Explore ${service.title}`}
              >
                <svg
                  className="service-arrow-icon"
                  viewBox="0 0 32 32"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M7 7 25 25M9 25h16V9" />
                </svg>
              </a>
              <span className="service-number service-reveal" aria-label={`Service ${index + 1}`}>
                ({String(index + 1).padStart(2, '0')})
              </span>

              <div className="service-card-bottom">
                <p className="service-description service-reveal">{service.description}</p>
                <ul className="service-list service-reveal" aria-label={`${service.title} services`}>
                  {service.areas.map((serviceArea) => (
                    <li key={serviceArea}>
                      <a
                        href={`/services/${createSlug(service.title)}/${createSlug(serviceArea)}`}
                        aria-label={serviceArea}
                      >
                        {renderLiftLabel(serviceArea)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Service;
