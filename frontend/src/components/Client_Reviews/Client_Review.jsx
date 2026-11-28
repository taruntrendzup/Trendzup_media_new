import { useEffect, useState } from 'react';
import './Client_Review.css';

const reviews = [
  {
    headlineLines: ['A new identity that finally', 'reflects where we’re heading'],
    quoteLines: [
      'We had a clear direction, but our brand didn’t match.',
      'TrendzUP Media turned that into a visual identity',
      'and digital experience that feels consistent and',
      'ready for the future.',
    ],
    name: 'Client name',
    role: 'Brand identity project',
    initials: 'C',
  },
  {
    headlineLines: ['The right team to turn our', 'next idea into action'],
    quoteLines: [
      'The process felt thoughtful from the first',
      'conversation. Every detail had a purpose, and',
      'the final experience makes it easier for us to',
      'connect with our customers.',
    ],
    name: 'Client name',
    role: 'Digital experience project',
    initials: 'C',
  },
  {
    headlineLines: ['A smoother digital experience,', 'built around our goals'],
    quoteLines: [
      'The team listened, asked the right questions,',
      'and delivered a solution that feels clear,',
      'dependable, and ready to grow with our business.',
    ],
    name: 'Client name',
    role: 'Web development project',
    initials: 'C',
  },
];

const contactLabel = 'Book a brief call';

const setContactButtonFillOrigin = (event) => {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--origin-x', `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty('--origin-y', `${event.clientY - bounds.top}px`);
};

function Client_Review() {
  const [activeReview, setActiveReview] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveReview((current) => (current + 1) % reviews.length);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, []);

  const showReview = (offset) => {
    setActiveReview((current) => (current + offset + reviews.length) % reviews.length);
  };

  const review = reviews[activeReview];

  return (
    <section className="client-reviews-section" aria-labelledby="client-reviews-heading">
      <div className="client-reviews-intro">
        <div className="client-reviews-title">
          <p className="client-reviews-eyebrow">What others say</p>
          <h2 id="client-reviews-heading">
            Stories backed by
            <br />
            proven results
          </h2>
        </div>
        <div className="client-reviews-summary">
          <p>
            We work closely with our clients, from the first idea to launch and
            beyond. No layers, no handovers—just direct collaboration and a
            shared focus on getting things done right.
          </p>
          <div className="client-reviews-trust">
            <span className="client-reviews-trust-mark" aria-hidden="true">T</span>
            <span>Trusted partner for ambitious brands</span>
          </div>
        </div>
      </div>

      <div className="client-reviews-content">
        <aside className="client-reviews-contact">
          <span className="client-reviews-contact-mark" aria-hidden="true">T</span>
          <h3>Ready to level up?</h3>
          <p>
            Got something in mind? Let’s talk. We’re happy to help shape it into
            something that works and feels right.
          </p>
          <a
            className="client-reviews-contact-button"
            href="#contact"
            aria-label={contactLabel}
            onPointerEnter={setContactButtonFillOrigin}
          >
            <span className="client-reviews-button-label" aria-hidden="true">
              {Array.from(contactLabel).map((character, index) => (
                <span className="client-reviews-button-letter" key={`${character}-${index}`}>
                  <span style={{ transitionDelay: `${index * 32}ms` }}>
                    {character === ' ' ? '\u00a0' : character}
                  </span>
                  <span style={{ transitionDelay: `${index * 32}ms` }}>
                    {character === ' ' ? '\u00a0' : character}
                  </span>
                </span>
              ))}
            </span>
            <span className="client-reviews-button-icon" aria-hidden="true">↗</span>
          </a>
        </aside>

        <div className="client-review-card" aria-label="Client reviews">
          <div className="client-review-controls" aria-label="Review navigation">
            <button
              type="button"
              onClick={() => showReview(-1)}
              aria-label="Show previous review"
            >
              ↑
            </button>
            <button
              type="button"
              onClick={() => showReview(1)}
              aria-label="Show next review"
            >
              ↓
            </button>
          </div>

          <div
            className="client-review-copy"
            key={activeReview}
            aria-live="polite"
            aria-atomic="true"
          >
            <h3>
              {review.headlineLines.map((line, index) => (
                <span className="client-review-line" key={line}>
                  <span
                    className="client-review-line-content"
                    style={{ '--line-index': index }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h3>
            <blockquote>
              “
              {review.quoteLines.map((line, index) => (
                <span className="client-review-line" key={line}>
                  <span
                    className="client-review-line-content"
                    style={{ '--line-index': index + review.headlineLines.length }}
                  >
                    {index === 0 ? `“${line}` : line}
                    {index === review.quoteLines.length - 1 ? '”' : ''}
                  </span>
                </span>
              ))}
            </blockquote>
            <span className="client-review-line">
              <span
                className="client-review-line-content"
                style={{ '--line-index': review.headlineLines.length + review.quoteLines.length }}
              >
                <span className="client-review-attribution">
                  <span className="client-review-initials" aria-hidden="true">{review.initials}</span>
                  <span>
                    <strong>{review.name}</strong>
                    <small>{review.role}</small>
                  </span>
                </span>
              </span>
            </span>
          </div>
          <p className="client-review-pagination" aria-hidden="true">
            {String(activeReview + 1).padStart(2, '0')} <span>/</span>{' '}
            {String(reviews.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}

export default Client_Review;
