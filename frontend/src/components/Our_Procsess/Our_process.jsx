import { useEffect, useRef } from 'react';
import './Our_process.css';

const processSteps = [
  {
    number: '01',
    title: 'Discover & Understand',
    description:
      'We explore your ideas, understand your vision, identify your business needs, and define clear project objectives.',
    theme: 'white',
  },
  {
    number: '02',
    title: 'Strategize & Plan',
    description:
      'We develop a well-defined strategy and actionable roadmap tailored to your goals, audience, and business requirements.',
    theme: 'yellow',
  },
  {
    number: '03',
    title: 'Conceptualize & Design',
    description:
      'We create multiple creative concepts, prototypes, and design solutions, helping you select the approach that best aligns with your vision.',
    theme: 'dark',
  },
  {
    number: '04',
    title: 'Develop & Implement',
    description:
      'We transform the selected concept into a practical solution through strategic execution, creative development, and technical implementation.',
    theme: 'yellow',
  },
  {
    number: '05',
    title: 'Review, Test & Launch',
    description:
      'We thoroughly review, test, and refine every detail to ensure quality, performance, and reliability before deployment and launch.',
    theme: 'white',
  },
  {
    number: '06',
    title: 'Deliver, Grow & Succeed',
    description:
      'We deliver results-driven solutions that help strengthen your brand, achieve your business goals, and drive sustainable growth.',
    theme: 'dark',
  },
];

function Our_process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const cards = Array.from(section.querySelectorAll('.process-card'));

    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return undefined;
    }

    section.classList.add('process-reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      {
        rootMargin: '0px 0px -30% 0px',
        threshold: 0,
      },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="our-process-section"
      id="our-process"
      ref={sectionRef}
      aria-labelledby="our-process-heading"
    >
      <header className="our-process-intro">
        <p className="our-process-eyebrow">Our Process</p>
        <h2 className="our-process-heading" id="our-process-heading">
          From First Idea
          <br />
          to Lasting Impact
        </h2>
        <p className="our-process-summary">
          A collaborative process that brings marketing, creativity, and technology together at
          every step.
        </p>
      </header>

      <div className="process-card-viewport">
        <div className="process-card-curve">
          {processSteps.map((step, index) => (
            <article
              className={`process-card process-card-${step.theme}`}
              key={step.number}
              style={{ '--process-index': index }}
            >
              <span className="process-card-number">{step.number}</span>
              <div className="process-card-copy">
                <h3 className="process-card-title">{step.title}</h3>
                <p className="process-card-description">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Our_process;
