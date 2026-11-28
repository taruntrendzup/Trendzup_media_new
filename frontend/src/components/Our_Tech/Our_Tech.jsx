import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaLinkedinIn,
  FaFacebookF,
  FaPinterestP,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Our_Tech.css';


const socials = [
  { name: 'Instagram', href: 'https://www.instagram.com/', className: 'instagram', mark: <FaInstagram />, delay: 0 },
  { name: 'YouTube', href: 'https://www.youtube.com/', className: 'youtube', mark: <FaYoutube />, delay: 0.4 },
  { name: 'WhatsApp', href: 'https://www.whatsapp.com/', className: 'whatsapp', mark: <FaWhatsapp />, delay: 0.2 },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', className: 'linkedin', mark: <FaLinkedinIn />, delay: 0.6 },
  { name: 'X', href: 'https://x.com/', className: 'x-social', mark: <FaXTwitter />, delay: 0.5 },
  { name: 'Facebook', href: 'https://www.facebook.com/', className: 'facebook', mark: <FaFacebookF />, delay: 0.1 },
  { name: 'Pinterest', href: 'https://www.pinterest.com/', className: 'pinterest', mark: <FaPinterestP />, delay: 0.3 },
  {
    name: 'IndiaMART',
    href: 'https://www.indiamart.com/',
    className: 'indiamart',
    mark: <img src="https://www.google.com/s2/favicons?domain=indiamart.com&sz=256" alt="" loading="lazy" />,
    delay: 0.7,
  },
];

const technologies = [
  { name: 'Next.js', slug: 'nextdotjs' },
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Prisma', slug: 'prisma' },
  { name: 'Ollama', slug: 'ollama' },
  { name: 'OpenAI', slug: 'openai' },
  { name: 'PHP', slug: 'php' },
  { name: 'PostgreSQL', slug: 'postgresql' },
  { name: 'Vite', slug: 'vite' },
  { name: 'React', slug: 'react' },
  { name: 'Svelte', slug: 'svelte' },
];

function Our_Tech() {
  const sectionRef = useRef(null);
  const [activeSocial, setActiveSocial] = useState('');

  const activateSocial = (event, socialClass) => {
    const section = sectionRef.current;
    const icon = event.currentTarget.querySelector('.our-tech-social-icon-face');
    if (!section || !icon) return;

    const sectionBounds = section.getBoundingClientRect();
    const iconBounds = icon.getBoundingClientRect();
    section.style.setProperty(
      '--social-origin-x',
      `${iconBounds.left + iconBounds.width / 2 - sectionBounds.left}px`,
    );
    section.style.setProperty(
      '--social-origin-y',
      `${iconBounds.top + iconBounds.height / 2 - sectionBounds.top}px`,
    );
    setActiveSocial(socialClass);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const revealItems = Array.from(section.querySelectorAll('.our-tech-reveal'));

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    section.classList.add('our-tech-reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="our-tech-section"
      ref={sectionRef}
      data-active-social={activeSocial || undefined}
      aria-labelledby="our-tech-heading"
    >
      <div
        key={activeSocial || 'idle'}
        className="our-tech-background-reveal"
        aria-hidden="true"
      />
      <div className="our-tech-intro our-tech-reveal">
        <h2 id="our-tech-heading">
          The Right Technology
          <br />
          for Every Project
        </h2>
        <p>
          We select technologies based on project goals, scalability,
          <br className="our-tech-desktop-break" /> maintainability, and long-term business value—not short-term trends.
        </p>
      </div>

      <div className="our-tech-logo-marquee our-tech-reveal" aria-label="Technology stack">
        <div className="our-tech-logo-track">
          {[...technologies, ...technologies].map((technology, index) => (
            <div
              className="our-tech-logo"
              key={`${technology.name}-${index}`}
              title={technology.name}
              aria-hidden={index >= technologies.length ? 'true' : undefined}
            >
              <img
                src={`https://cdn.simpleicons.org/${technology.slug}/FFFFFF`}
                alt={index < technologies.length ? technology.name : ''}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className="our-tech-social-section"
        onMouseLeave={() => setActiveSocial('')}
      >
      <div className="our-tech-social-grid-bg" aria-hidden="true" />

      <div className="our-tech-social-heading-wrap">
        <motion.h2
          className="our-tech-social-heading"
          initial={{ opacity: 0, y: 35, filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          Join the <span>TrendzUP Digital</span> Journey
        </motion.h2>

        <motion.p
          className="our-tech-social-description"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          Connect with us, explore our content and be part of what comes next.
        </motion.p>
      </div>

      <div className="our-tech-social-icons-area">
        {socials.map((social, index) => (
          <motion.a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${social.name}`}
            className={`our-tech-social-card our-tech-social-card-${index + 1} ${social.className}`}
            onMouseEnter={(event) => activateSocial(event, social.className)}
            onFocus={(event) => activateSocial(event, social.className)}
            onBlur={() => setActiveSocial('')}
            initial={{ opacity: 0, y: 35, filter: 'blur(12px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, delay: social.delay * 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="our-tech-social-icon-face">
              <span className="our-tech-social-icon-mark">
                {social.mark}
              </span>
            </span>
            <span className="our-tech-social-tooltip">{social.name}</span>
          </motion.a>
        ))}
      </div>
      </div>

    </section>
  );
}

export default Our_Tech;
