import { useEffect, useRef } from 'react';
import './Why_us.css';

const partnershipModels = [
  {
    label: 'Plug Into Projects',
    title: 'PROJECT-BY-PROJECT',
    description:
      'Need support for a specific project? We integrate seamlessly with your team, ensuring clear communication, reliable delivery, and consistent quality.',
    details: ['One-off Projects', 'Overflow Work', 'MVPs', 'Design & Development', 'Technical Support'],
    theme: 'lime',
    decoration: 'dots',
  },
  {
    label: 'Dedicated Partnership',
    title: 'WHITE LABEL DIGITAL TEAM',
    description:
      'An extension of your team, working seamlessly behind your brand with the expertise, precision, and reliability every project deserves.',
    details: [
      'White-Label Ready',
      'Dedicated Team',
      'Scalable Capacity',
      'Integrated Workflow',
      'Long-Term Collaboration',
    ],
    footer: ['Agencies', 'Ongoing Delivery', 'Long-Term Partnerships'],
    theme: 'light',
    decoration: 'none',
  },
  {
    label: 'On-Demand Support',
    title: 'Support',
    description:
      'Access flexible support when you need it, with hours allocated to development, maintenance, improvements, and technical tasks as priorities arise.',
    details: ['Technical Support', 'Maintenance', 'Updates & Improvements'],
    theme: 'dark',
    decoration: 'dots',
    showPartnerCta: true,
  },
];

function Why_us() {
  const sectionRef = useRef(null);

  const setPartnerButtonOrigin = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      '--origin-x',
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      '--origin-y',
      `${event.clientY - bounds.top}px`,
    );
  };

  const handlePartnerButtonMove = (event) => {
    if (event.pointerType === 'touch') return;

    const button = event.currentTarget;
    const card = button.offsetParent;
    if (!card) return;

    const cardBounds = card.getBoundingClientRect();
    const centerX = button.offsetLeft + button.offsetWidth / 2;
    const centerY = button.offsetTop + button.offsetHeight / 2;
    const pointerX = event.clientX - cardBounds.left;
    const pointerY = event.clientY - cardBounds.top;
    const offsetX = Math.max(-28, Math.min(28, (pointerX - centerX) * 0.22));
    const offsetY = Math.max(-28, Math.min(28, (pointerY - centerY) * 0.22));
    const stretchX = 1 + Math.min(Math.abs(offsetX) / 350, 0.06);
    const stretchY = 1 + Math.min(Math.abs(offsetY) / 350, 0.06);

    button.style.setProperty('--magnet-x', `${offsetX}px`);
    button.style.setProperty('--magnet-y', `${offsetY}px`);
    button.style.setProperty('--magnet-scale-x', `${stretchX}`);
    button.style.setProperty('--magnet-scale-y', `${stretchY}`);
    setPartnerButtonOrigin(event);
  };

  const resetPartnerButton = (event) => {
    const button = event.currentTarget;
    button.style.setProperty('--magnet-x', '0px');
    button.style.setProperty('--magnet-y', '0px');
    button.style.setProperty('--magnet-scale-x', '1');
    button.style.setProperty('--magnet-scale-y', '1');
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const revealElements = Array.from(
      section.querySelectorAll('.why-us-card, .why-us-reveal'),
    );

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    section.classList.add('why-us-reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18 },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="why-us-section"
      id="why-us"
      ref={sectionRef}
      aria-labelledby="why-us-heading"
    >
      <p className="why-us-eyebrow">Why Work With TrendzUP Media</p>
      <h2 className="why-us-heading" id="why-us-heading">
        <span className="why-us-heading-track" aria-hidden="true">
          {[0, 1].map((repeat) => (
            <span className="why-us-heading-copy" key={repeat}>
              <span className="why-us-spark">✣</span>
              <span>Flexible Partnership Models</span>
              <span className="why-us-spark">✣</span>
            </span>
          ))}
        </span>
        <span className="why-us-sr-only">Flexible Partnership Models</span>
      </h2>

      <div className="why-us-cards">
        {partnershipModels.map((model, index) => (
          <article
            className={`why-us-card why-us-card-${model.theme}`}
            key={model.label}
          >
            <div className="why-us-card-label why-us-reveal">
              <span className="why-us-status-dot" aria-hidden="true" />
              <span>{model.label}</span>
            </div>

            {model.decoration === 'dots' && (
              <div className="why-us-dot-grid" aria-hidden="true">
                {Array.from({ length: index === 0 ? 12 : 15 }, (_, dot) => (
                  <span key={dot} />
                ))}
              </div>
            )}

            {model.showPartnerCta && (
              <a
                className="why-us-partner-cta"
                href="#contact"
                onPointerEnter={setPartnerButtonOrigin}
                onPointerMove={handlePartnerButtonMove}
                onPointerLeave={resetPartnerButton}
              >
                Become a
                <br />
                partner
              </a>
            )}

            {model.theme === 'dark' ? (
              <h3 className="why-us-card-title why-us-card-title-vertical why-us-reveal">
                {model.title}
              </h3>
            ) : (
              <h3 className="why-us-card-title why-us-reveal">{model.title}</h3>
            )}

            <p className="why-us-card-description why-us-reveal">{model.description}</p>

            {model.theme === 'light' ? (
              <ul className="why-us-detail-list why-us-reveal">
                {model.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : (
              <ul className="why-us-tag-list why-us-reveal">
                {model.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}

            {model.footer && (
              <p className="why-us-card-footer why-us-reveal">
                {model.footer.map((item, footerIndex) => (
                  <span key={item}>
                    {footerIndex > 0 && <span className="why-us-separator">/</span>}
                    {item}
                  </span>
                ))}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Why_us;
