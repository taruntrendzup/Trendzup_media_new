import { useEffect, useRef, useState } from 'react';
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Footer.css';

const primaryLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Project', href: '#project' },
  { label: 'Contact', href: '#contact' },
];

const resourceLinks = [
  { label: 'Insights', href: '#our-tech-heading' },
  { label: 'Events', href: '#projects' },
  { label: 'Team', href: '#contact' },
  { label: 'Careers', href: '#contact' },
  { label: 'Case Studies', href: '#services' },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: <FaInstagram /> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: <FaLinkedin /> },
  { label: 'GitHub', href: 'https://github.com/', icon: <FaGithub /> },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: <FaYoutube /> },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: <FaFacebook /> },
  { label: 'X', href: 'https://x.com/', icon: <FaXTwitter /> },
];

function Footer() {
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  );
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className={`site-footer${isVisible ? ' is-visible' : ''}${isInView ? ' is-in-view' : ''}`}
      aria-label="Site footer"
    >
      <div className="site-footer-content">
        <div className="site-footer-top">
          <a className="site-footer-logo" href="#home" aria-label="TrendzUP Media home">
            <img src="/trendzup_logo_white.png" alt="TrendzUP Media" />
          </a>
          <p className="site-footer-tagline">
            We build scalable IT solutions, modern
            <br />
            web applications, and powerful
            <br />
            software systems that help businesses
            <br />
            grow digitally.
          </p>
        </div>

        <div className="site-footer-columns">
          <nav className="site-footer-nav" aria-label="Company">
            {primaryLinks.map(({ label, href }) => (
              <a href={href} key={label}>{label}</a>
            ))}
          </nav>

          <address className="site-footer-contact">
            <a href="mailto:hello@trendzupmediac.com">hello@trendzupmediac.com</a>
            <a href="tel:+919310563727">+91 9310563727</a>
            <a href="tel:+919310563757">+91 9310563757</a>
          </address>

          <div className="site-footer-addresses">
            <address>
              208/9, 2nd Floor, Somdutt Chamber-2,
              <br />
              Bhikaji Cama Place,
              <br />
              New Delhi, Delhi 110066, India
            </address>
            <address>
              307/3rd Floor Vardhaman Gee Dee
              <br />
              Plaza Building,
              <br />
              Sector 12 Dwarka, New Delhi 110075
            </address>
          </div>

          <nav className="site-footer-nav site-footer-nav-secondary" aria-label="More">
            {resourceLinks.map(({ label, href }) => (
              <a href={href} key={label}>{label}</a>
            ))}
          </nav>
        </div>

        <p className="site-footer-wordmark" aria-label="TrendzUP Media">TrendzUP Media</p>

        <div className="site-footer-bottom">
          <nav className="site-footer-legal" aria-label="Legal">
            <a href="#privacy-policy">Privacy Policy</a>
            <a href="#terms-of-use">Terms of Use</a>
            <a href="#trust">Blog</a>
          </nav>

          <p className="site-footer-copyright">© 2026 Signifco. All rights reserved.</p>

          <nav className="site-footer-socials" aria-label="Social media">
            {socialLinks.map(({ label, href, icon }) => (
              <a href={href} key={label} aria-label={label} target="_blank" rel="noreferrer">
                {icon}
              </a>
            ))}
          </nav>
        </div>

        <button className="site-footer-back-to-top" type="button" onClick={scrollToTop} aria-label="Back to top">
          <span aria-hidden="true"><img src="https://cdn-icons-png.flaticon.com/128/15062/15062239.png" alt="" /></span>
        </button>
      </div>
    </footer>
  );
}

export default Footer;
