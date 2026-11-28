import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import './Hero.css';

interface HeroProps {
  onPrimaryClick?: () => void;
}

const headline = 'Marketing & IT Design & Development';
const partnerLabels = [
  'Schiphol',
  'KVK',
  'VOLVO',
  'FORTA',
  'INTERSPORT',
  'hunkemöller',
  'Wolford',
  'ecco',
  'YVES ROCHER',
  'insights',
  'Leiden',
  'Gemeente Utrecht',
  'avans',
  'SAMSUNG BUSINESS CENTER',
  'KLINGER',
  'Koppert',
  'DLG',
  'bring',
];
const loaderImages = [
  'https://cdn.prod.website-files.com/6ab4dcc71357b693598217a3/6abb5d7b9119f7aca6b8c441_Varsity_hero.webp',
  'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=960&q=85',
  'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=960&q=85',
  'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=960&q=85',
  'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=960&q=85',
];
const loaderDuration = 4000;
const loaderFadeDuration = 900;
const loaderProgressDuration = loaderDuration - loaderFadeDuration;
const loaderImageInterval = 450;

const renderButtonLabel = (label: string, className: string) => (
  <span className={className}>
    {[...label].map((letter, index) => (
      <span className="hero-button-letter" key={`${letter}-${index}`}>
        <span
          className="hero-button-letter-current"
          style={{ transitionDelay: `${index * 32}ms` }}
        >
          {letter}
        </span>
        <span
          className="hero-button-letter-next"
          aria-hidden="true"
          style={{ transitionDelay: `${index * 32}ms` }}
        >
          {letter}
        </span>
      </span>
    ))}
  </span>
);

const setButtonFillOrigin = (event: ReactPointerEvent<HTMLElement>) => {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--origin-x', `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty('--origin-y', `${event.clientY - bounds.top}px`);
};

const Hero: React.FC<HeroProps> = ({ onPrimaryClick }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [scrollDirection, setScrollDirection] = useState<'left' | 'right'>('left');
  const [isLoaded, setIsLoaded] = useState(false);
  const [loaderDotCount, setLoaderDotCount] = useState(1);
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [loaderImageIndex, setLoaderImageIndex] = useState(0);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const glassHighlight = hero.querySelector<HTMLElement>('.hero-glass-highlight');
    if (!glassHighlight) return undefined;

    const position = { x: 0, y: 0 };
    let target = { x: 0, y: 0 };
    let frameId = 0;
    let hideTimer = 0;

    const animateGlass = () => {
      frameId = 0;
      position.x += (target.x - position.x) * 0.24;
      position.y += (target.y - position.y) * 0.24;
      glassHighlight.style.left = `${position.x}px`;
      glassHighlight.style.top = `${position.y}px`;

      if (Math.abs(target.x - position.x) > 0.5 || Math.abs(target.y - position.y) > 0.5) {
        frameId = window.requestAnimationFrame(animateGlass);
      }
    };

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      target = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      hero.classList.add('has-pointer-glass');
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        hero.classList.remove('has-pointer-glass');
      }, 800);

      if (frameId === 0) frameId = window.requestAnimationFrame(animateGlass);
    };

    const handlePointerLeave = () => {
      window.clearTimeout(hideTimer);
      hero.classList.remove('has-pointer-glass');
    };

    hero.addEventListener('pointermove', handlePointerMove, { passive: true });
    hero.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', handlePointerLeave);
      window.clearTimeout(hideTimer);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
      hero.classList.remove('has-pointer-glass');
    };
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const dotTimer = window.setInterval(
      () => setLoaderDotCount((count) => (count % 3) + 1),
      400,
    );
    const progressStartedAt = window.performance.now();
    const progressTimer = window.setInterval(() => {
      const progress = Math.min(
        100,
        Math.floor(((window.performance.now() - progressStartedAt) / loaderProgressDuration) * 100),
      );
      setLoaderProgress(progress);
      if (progress === 100) {
        window.clearInterval(progressTimer);
      }
    }, 35);
    const imageTimer = window.setInterval(
      () => setLoaderImageIndex((index) => index + 1),
      loaderImageInterval,
    );
    const loaderTimer = window.setTimeout(() => {
      window.clearInterval(dotTimer);
      window.clearInterval(progressTimer);
      window.clearInterval(imageTimer);
      setLoaderProgress(100);
      setIsLoaded(true);
      document.body.style.overflow = previousOverflow;
    }, loaderProgressDuration);
    const navbarTimer = window.setTimeout(
      () => document.body.classList.add('hero-intro-complete'),
      loaderDuration + 900,
    );

    return () => {
      window.clearInterval(dotTimer);
      window.clearInterval(progressTimer);
      window.clearInterval(imageTimer);
      window.clearTimeout(loaderTimer);
      window.clearTimeout(navbarTimer);
      document.body.classList.remove('hero-intro-complete');
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const updateDirection = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY !== previousScrollY) {
        setScrollDirection(currentScrollY > previousScrollY ? 'left' : 'right');
        previousScrollY = currentScrollY;
      }
    };

    window.addEventListener('scroll', updateDirection, { passive: true });
    return () => window.removeEventListener('scroll', updateDirection);
  }, []);

  return (
    <>
      <div
        className={`intro-loader${isLoaded ? ' is-hidden' : ''}`}
        role="status"
        aria-label={`Loading TrendzUP Media ${String(loaderProgress).padStart(2, '0')} percent`}
        aria-hidden={isLoaded}
      >
        <div className="intro-loader-content">
          <div className="intro-loader-heading">
            <span>Loading<span className="intro-loader-dots">{'.'.repeat(loaderDotCount)}</span></span>
            <span className="intro-loader-counter">{String(loaderProgress).padStart(2, '0')}</span>
          </div>
          <div
            className="intro-loader-progress"
            role="progressbar"
            aria-label="Page loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={loaderProgress}
          >
            <span
              className="intro-loader-progress-fill"
              style={{ transform: `scaleX(${loaderProgress / 100})` }}
            />
          </div>
        </div>
        <div className="intro-loader-image-frame" aria-hidden="true">
          {Array.from({ length: Math.min(3, loaderImageIndex + 1) }, (_, stackIndex) => {
            const imageIndex = loaderImageIndex - Math.min(2, loaderImageIndex) + stackIndex;
            const isActive = imageIndex === loaderImageIndex;
            return (
              <img
                className={`intro-loader-image${isActive ? ' is-active' : ` is-previous is-previous-${loaderImageIndex - imageIndex}`}`}
                key={imageIndex}
                src={loaderImages[imageIndex % loaderImages.length]}
                alt=""
              />
            );
          })}
        </div>
      </div>

      <section className={`hero${isLoaded ? ' is-entered' : ''}`} id="home" ref={heroRef}>
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-glass-layer" aria-hidden="true">
          <span className="hero-glass-highlight" />
        </div>

        <div
          className="hero-intro"
          aria-label="Availability"
          onPointerEnter={setButtonFillOrigin}
        >
          {renderButtonLabel('Get In Touch', 'hero-intro-label')}
          <span className="hero-talk-status-dot" aria-hidden="true" />
        </div>

        <div className={`hero-marquee hero-marquee-${scrollDirection}`}>
          <h1 className="hero-marquee-track" aria-label={headline}>
            <span aria-hidden="true">{headline}</span>
            <span aria-hidden="true">{headline}</span>
          </h1>
        </div>

        <div className="hero-copy">
          <p className="hero-lead">
            TrendzUP Media helps ambitious brands grow through strategic marketing
            and high-performing digital experiences.
          </p>
          <div className="hero-detail">
            <p>
              TrendzUP Media combines marketing strategy, creative design and
              modern development to turn attention into measurable growth.
            </p>
            <span className="hero-signature">Ideas that create momentum</span>
          </div>
          <button
            className="hero-book-meeting"
            onClick={onPrimaryClick}
            onPointerEnter={setButtonFillOrigin}
          >
            {renderButtonLabel('Book your free meeting', 'hero-book-meeting-label')}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#00832d" d="M3 7.2 12 12v9L3 16.2z" />
              <path fill="#0066da" d="M3 7.2 12 12l4-2.2V4.5H6.4z" />
              <path fill="#2684fc" d="M3 7.2v9l3.4-1.8V5.4z" />
              <path fill="#00ac47" d="M12 12v9l9-4.8v-4.8z" />
              <path fill="#ffba00" d="M16 4.5v5.3l5 2.6V7.6z" />
              <path fill="#ea4335" d="M12 12 21 7.6l-5-3.1z" />
            </svg>
          </button>
        </div>
      </section>

      <section className="partner-showcase" aria-label="Our partners">
        <h2 className="partner-showcase-heading">Discover all our clients</h2>
        <div className="partner-showcase-marquee" aria-hidden="true">
          <div className="partner-showcase-track">
            {[...partnerLabels, ...partnerLabels].map((partner, index) => (
              <span className="partner-showcase-name" key={`${partner}-${index}`}>
                {partner}
              </span>
            ))}
          </div>
        </div>
        <span className="sr-only">Our partners include {partnerLabels.join(', ')}.</span>
      </section>
    </>
  );
};

export default Hero;
