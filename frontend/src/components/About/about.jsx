import { useEffect, useRef } from 'react';
import './about.css';

const headlineRows = [
  "We've built & scaled",
  'digital solutions for',
  'over a decade',
];

const description =
  'We bring marketing, design and development together under one team. From audience insight and campaign strategy to websites, interfaces and scalable technology, every deliverable is built to strengthen your brand and deliver measurable business results.';

const setButtonFillOrigin = (event) => {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--origin-x', `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty('--origin-y', `${event.clientY - bounds.top}px`);
};

const renderButtonLabel = (label) => (
  <span className="about-button-label" aria-hidden="true">
    {[...label].map((letter, index) => (
      <span className="about-button-letter" key={`${letter}-${index}`}>
        <span
          className="about-button-letter-current"
          style={{ transitionDelay: `${index * 32}ms` }}
        >
          {letter}
        </span>
        <span
          className="about-button-letter-next"
          aria-hidden="true"
          style={{ transitionDelay: `${index * 32}ms` }}
        >
          {letter}
        </span>
      </span>
    ))}
  </span>
);

const renderAnimatedText = (text, startIndex = 0) => (
  <span aria-hidden="true">
    {text.split(/(\s+)/).map((part, partIndex, parts) => {
      const start = startIndex + parts.slice(0, partIndex).join('').length;
      if (/^\s+$/.test(part)) return part;

      return (
        <span
          className="about-reveal-word"
          key={`${part}-${partIndex}`}
          data-reveal-start={start}
          data-reveal-end={start + part.length - 1}
        >
          {[...part].map((letter, index) => (
            <span
              className="about-reveal-letter"
              key={`${letter}-${index}`}
              data-reveal-index={start + index}
            >
              {letter}
            </span>
          ))}
        </span>
      );
    })}
  </span>
);

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const letters = Array.from(section.querySelectorAll('.about-reveal-letter'));
    const words = Array.from(section.querySelectorAll('.about-reveal-word'));
    const lastRevealIndex = letters.reduce(
      (lastIndex, letter) => Math.max(lastIndex, Number(letter.dataset.revealIndex)),
      0,
    );
    let frameId = 0;

    const updateReveal = () => {
      frameId = 0;
      const bounds = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrollProgress = Math.min(
        1,
        Math.max(0, (viewportHeight - bounds.top) / viewportHeight),
      );

      letters.forEach((letter) => {
        const index = Number(letter.dataset.revealIndex);
        const start = lastRevealIndex === 0 ? 0 : index / (lastRevealIndex + 1);
        const end = lastRevealIndex === 0 ? 1 : (index + 1) / (lastRevealIndex + 1);
        const progress = Math.min(1, Math.max(0, (scrollProgress - start) / (end - start)));
        const easedProgress = progress * progress * (3 - 2 * progress);
        letter.style.setProperty('--letter-opacity', `${easedProgress}`);
        letter.style.setProperty('--letter-blur', `${(1 - easedProgress) * 18}px`);
        letter.style.setProperty('--letter-offset', `${(1 - easedProgress) * -48}px`);
      });

      words.forEach((word) => {
        const start = Number(word.dataset.revealStart) / (lastRevealIndex + 1);
        const end = (Number(word.dataset.revealEnd) + 1) / (lastRevealIndex + 1);
        const progress = Math.min(1, Math.max(0, (scrollProgress - start) / (end - start)));
        const easedProgress = progress * progress * (3 - 2 * progress);
        word.style.setProperty('--word-blur', `${(1 - easedProgress) * 14}px`);
      });
    };

    const scheduleUpdate = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(updateReveal);
    };

    updateReveal();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const headlineLength = headlineRows.reduce((length, row) => length + row.length, 0);

  return (
    <section
      className="about-section"
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
    >
      <div className="about-content">
        <h2 className="about-heading" id="about-heading" aria-label={headlineRows.join(' ')}>
          <span className="about-heading-row">{renderAnimatedText(headlineRows[0])}</span>
          <span className="about-heading-row about-heading-row-with-image">
            <img
              className="about-heading-image"
              src="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=320&h=180&q=85"
              alt=""
              aria-hidden="true"
            />
            {renderAnimatedText(headlineRows[1], headlineRows[0].length)}
          </span>
          <span className="about-heading-row">
            {renderAnimatedText(headlineRows[2], headlineRows[0].length + headlineRows[1].length)}
          </span>
        </h2>

        <div className="about-details">
          <p
            className="about-description"
            aria-label={description}
          >
            {renderAnimatedText(description, headlineLength)}
          </p>

          <button
            className="about-makers-button"
            type="button"
            onPointerEnter={setButtonFillOrigin}
            aria-label="More About US"
          >
            {renderButtonLabel('More About US')}
            <span className="about-maker-avatars" aria-hidden="true">
              {/* <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80" alt="" /> */}
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80" alt="" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default About;
