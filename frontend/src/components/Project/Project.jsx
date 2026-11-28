import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Project.css';

const projects = [
  {
    name: 'Hunger Rest',
    category: 'Food delivery · Digital experience',
    description: 'A vibrant ordering experience designed to make finding a great meal feel effortless.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=2200&q=85',
    tone: 'red',
  },
  {
    name: 'Northstar',
    category: 'Technology · Brand platform',
    description: 'A confident digital home for a team building what comes next.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85',
    tone: 'blue',
  },
  {
    name: 'Form & Field',
    category: 'Lifestyle · E-commerce',
    description: 'A refined storefront that brings considered products and thoughtful details forward.',
    image:
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2200&q=85',
    tone: 'sand',
  },
  {
    name: 'Citrus Club',
    category: 'Hospitality · Campaign',
    description: 'A fresh, playful campaign built to turn a first visit into a lasting habit.',
    image:
      'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=2200&q=85',
    tone: 'orange',
  },
  {
    name: 'Aster Living',
    category: 'Property · Web design',
    description: 'A warm, intuitive property experience that makes finding a place feel personal.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85',
    tone: 'green',
  },
];

const setButtonFillOrigin = (event) => {
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--origin-x', `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty('--origin-y', `${event.clientY - bounds.top}px`);
};

const renderButtonLabel = (label) => (
  <span className="projects-button-label" aria-hidden="true">
    {[...label].map((letter, index) => (
      <span className="projects-button-letter" key={`${letter}-${index}`}>
        <span style={{ transitionDelay: `${index * 24}ms` }}>{letter}</span>
        <span aria-hidden="true" style={{ transitionDelay: `${index * 24}ms` }}>
          {letter}
        </span>
      </span>
    ))}
  </span>
);

function Project() {
  const galleryRef = useRef(null);
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const activeUpdateFrameRef = useRef(null);
  const [activeProject, setActiveProject] = useState(0);
  const [loadedImages, setLoadedImages] = useState(() => new Set([0]));

  useEffect(() => {
    const gallery = galleryRef.current;
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!gallery || !section || !stage) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.classList.add('is-visible');
        revealObserver.disconnect();
      },
      { threshold: 0 },
    );
    revealObserver.observe(section);

    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const index = Number(entry.target.dataset.projectIndex);
          setLoadedImages((current) => {
            if (current.has(index)) return current;
            const next = new Set(current);
            next.add(index);
            if (index > 0) next.add(index - 1);
            if (index < projects.length - 1) next.add(index + 1);
            return next;
          });
          imageObserver.unobserve(entry.target);
        });
      },
      {
        root: gallery,
        rootMargin: '25% 25% 25% 25%',
        threshold: 0,
      },
    );

    gallery.querySelectorAll('.project-slide').forEach((slide) => imageObserver.observe(slide));

    const media = gsap.matchMedia();
    media.add('(min-width: 761px)', () => {
      const getMaxScroll = () => Math.max(0, gallery.scrollWidth - gallery.clientWidth);
      const galleryPosition = { scrollLeft: gallery.scrollLeft };

      gsap.to(galleryPosition, {
        scrollLeft: getMaxScroll,
        ease: 'none',
        onUpdate: () => {
          gallery.scrollLeft = galleryPosition.scrollLeft;
        },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: () => `+=${getMaxScroll()}`,
          pin: stage,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    ScrollTrigger.refresh();

    return () => {
      media.revert();
      revealObserver.disconnect();
      imageObserver.disconnect();
      if (activeUpdateFrameRef.current) {
        cancelAnimationFrame(activeUpdateFrameRef.current);
      }
    };
  }, []);

  const updateActiveProject = () => {
    if (activeUpdateFrameRef.current) {
      cancelAnimationFrame(activeUpdateFrameRef.current);
    }

    activeUpdateFrameRef.current = requestAnimationFrame(() => {
      const gallery = galleryRef.current;
      if (!gallery) return;

      const galleryCenter = gallery.getBoundingClientRect().left + gallery.clientWidth / 2;
      const slides = Array.from(gallery.querySelectorAll('.projects-gallery-item'));
      const closestSlide = slides.reduce(
        (closest, slide, index) => {
          const slideCenter = slide.getBoundingClientRect().left + slide.clientWidth / 2;
          const distance = Math.abs(slideCenter - galleryCenter);
          return distance < closest.distance ? { index, distance } : closest;
        },
        { index: 0, distance: Number.POSITIVE_INFINITY },
      );

      setActiveProject(closestSlide.index);
      activeUpdateFrameRef.current = null;
    });
  };

  return (
    <section
      className="projects-section"
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
    >
      <header className="projects-intro">
          <p className="projects-description">
            A selection of work shaped by strategy, creativity, and technology. Each project starts
            with a challenge and ends with something made to move businesses forward.
          </p>
          <h2 className="projects-heading" id="projects-heading">
            Selected
            <br />
            Projects
          </h2>
      </header>

      <div className="projects-sticky" ref={stageRef}>
        <div
          className="projects-gallery"
          ref={galleryRef}
          onScroll={updateActiveProject}
          aria-label="Selected projects, scroll horizontally to explore"
          tabIndex={0}
        >
        {projects.map((project, index) => (
          <article
            className={`project-slide projects-gallery-item project-slide-${project.tone}${
              activeProject === index ? ' is-active' : ''
            }`}
            key={project.name}
            data-project-index={index}
            style={
              loadedImages.has(index)
                ? { backgroundImage: `url("${project.image}")` }
                : undefined
            }
            aria-label={`Project ${index + 1} of ${projects.length}: ${project.name}`}
          >
            <div className="project-slide-overlay" aria-hidden="true" />
            <div className="project-topline">
              <span className="project-brand-mark" aria-hidden="true">
                tu
              </span>
              <span className="project-category">{project.category}</span>
            </div>
            <div className="project-slide-bottom">
              <div className="project-slide-copy">
                <p className="project-description">{project.description}</p>
                <h3 className="project-title">{project.name}</h3>
              </div>
              <span className="project-index">#{String(index + 1).padStart(2, '0')}</span>
            </div>
            <a
              className="project-open-link"
              href={`/projects/${project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
              aria-label={`View ${project.name} project`}
            >
              <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
        <article
          className={`projects-final-cta projects-gallery-item${
            activeProject === projects.length ? ' is-active' : ''
          }`}
        >
          <div className="projects-final-copy">
            <p className="projects-final-eyebrow">Have a good one in mind?</p>
            <h3 className="projects-final-heading">
              Think Bigger.
              <br />
              Create Smarter.
              <br />
              Grow Faster.
            </h3>
            <div className="projects-final-actions">
              <a
                className="projects-final-button projects-final-button-primary"
                href="#contact"
                onPointerEnter={setButtonFillOrigin}
                aria-label="Let’s Start Your Project"
              >
                {renderButtonLabel('Let’s Start Your Project')}
                <span className="projects-button-icon" aria-hidden="true">↗</span>
              </a>
              <a
                className="projects-final-button projects-final-button-secondary"
                href="/projects"
                onPointerEnter={setButtonFillOrigin}
                aria-label="Explore More Projects"
              >
                {renderButtonLabel('Explore More Projects')}
                <span className="projects-button-icon" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <img
            className="projects-laptop"
            src="/project_last.png"
            alt=""
            loading="lazy"
            decoding="async"
          />
        </article>
        </div>
      </div>
    </section>
  );
}

export default Project;
