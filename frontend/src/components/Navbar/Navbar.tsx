import type { MouseEvent, PointerEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About us', href: '#about' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
];

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFloatingToggle, setShowFloatingToggle] = useState(false);
  const floatingToggleRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuOpenerRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const updateFloatingToggle = () => {
      setShowFloatingToggle(
        document.body.classList.contains('hero-intro-complete') &&
          window.scrollY > window.innerHeight * 0.65,
      );
    };

    updateFloatingToggle();
    window.addEventListener('scroll', updateFloatingToggle, { passive: true });
    window.addEventListener('resize', updateFloatingToggle);
    return () => {
      window.removeEventListener('scroll', updateFloatingToggle);
      window.removeEventListener('resize', updateFloatingToggle);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        menuOpenerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const openMenuFromButton = (event: MouseEvent<HTMLButtonElement>) => {
    menuOpenerRef.current = event.currentTarget;
    const bounds = event.currentTarget.getBoundingClientRect();
    const menuOrigin = {
      x: event.clientX || bounds.left + bounds.width / 2,
      y: event.clientY || bounds.top + bounds.height / 2,
    };

    document.documentElement.style.setProperty('--menu-origin-x', `${menuOrigin.x}px`);
    document.documentElement.style.setProperty('--menu-origin-y', `${menuOrigin.y}px`);
    setMenuOpen(true);
  };

  const renderLetters = (label: string) => (
    <span className="nav-link-label" aria-hidden="true">
      {[...label].map((letter, index) => (
        <span className="nav-letter" key={`${letter}-${index}`}>
          <span
            className="nav-letter-current"
            style={{ transitionDelay: `${index * 32}ms` }}
          >
            {letter}
          </span>
          <span
            className="nav-letter-next"
            aria-hidden="true"
            style={{ transitionDelay: `${index * 32}ms` }}
          >
            {letter}
          </span>
        </span>
      ))}
    </span>
  );

  const setMenuButtonOrigin = (event: PointerEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    const bounds = button.getBoundingClientRect();
    button.dataset.originCenterX = String(bounds.left + bounds.width / 2);
    button.dataset.originCenterY = String(bounds.top + bounds.height / 2);
  };

  const handleMenuButtonPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'touch') return;

    const button = event.currentTarget;
    const centerX = Number(button.dataset.originCenterX);
    const centerY = Number(button.dataset.originCenterY);
    const offsetX = Math.max(-18, Math.min(18, (event.clientX - centerX) * 0.18));
    const offsetY = Math.max(-12, Math.min(12, (event.clientY - centerY) * 0.18));

    button.style.setProperty('--menu-magnet-x', `${offsetX}px`);
    button.style.setProperty('--menu-magnet-y', `${offsetY}px`);
    button.style.setProperty(
      '--menu-stretch-x',
      `${1 + Math.min(Math.abs(offsetX) / 400, 0.045)}`,
    );
    button.style.setProperty(
      '--menu-stretch-y',
      `${1 + Math.min(Math.abs(offsetY) / 400, 0.045)}`,
    );
  };

  const resetMenuButtonPointer = (event: PointerEvent<HTMLButtonElement>) => {
    const button = event.currentTarget;
    button.style.setProperty('--menu-magnet-x', '0px');
    button.style.setProperty('--menu-magnet-y', '0px');
    button.style.setProperty('--menu-stretch-x', '1');
    button.style.setProperty('--menu-stretch-y', '1');
  };

  return (
    <>
      <nav className="navbar" aria-label="Main navigation" inert={menuOpen}>
        <a className="navbar-logo" href="#home" onClick={closeMenu} aria-label="TrendzUP Media home">
          <img src="/trendzup_logo_white.png" alt="TrendzUP Media" />
        </a>

        <button
          ref={menuToggleRef}
          className={`navbar-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="full-screen-navigation"
          onPointerEnter={setMenuButtonOrigin}
          onPointerMove={handleMenuButtonPointerMove}
          onPointerLeave={resetMenuButtonPointer}
          onClick={openMenuFromButton}
        >
          <span />
          <span />
        </button>

        <div className="navbar-menu">
          <div className="navbar-links">
            {navigationLinks.map(({ label, href }) => (
              <a className="nav-link" href={href} aria-label={label} key={label}>
                {renderLetters(label)}
              </a>
            ))}
          </div>
          <div className="navbar-actions">
            <a className="nav-link nav-login" href="#login" aria-label="Login">
              {renderLetters('Login')}
            </a>
            <a
              className="nav-register"
              href="#register"
              aria-label="Get Start"
            >
              <span className="nav-register-label">{renderLetters('Get Start')}</span>
            </a>
          </div>
        </div>

      </nav>

      <button
        ref={floatingToggleRef}
        className={`navbar-floating-toggle${showFloatingToggle ? ' is-visible' : ''}`}
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={menuOpen}
        aria-controls="full-screen-navigation"
        tabIndex={showFloatingToggle ? 0 : -1}
        onPointerEnter={setMenuButtonOrigin}
        onPointerMove={handleMenuButtonPointerMove}
        onPointerLeave={resetMenuButtonPointer}
        onClick={openMenuFromButton}
      >
        <span />
        <span />
      </button>

      <div
        className={`full-screen-navigation${menuOpen ? ' is-open' : ''}`}
        id="full-screen-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <a className="full-screen-navigation-logo" href="#home" onClick={closeMenu} aria-label="TrendzUP Media home">
          <img src="/trendzup_logo_white.png" alt="TrendzUP Media" />
        </a>
        <button
          className="full-screen-navigation-close"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => {
            closeMenu();
            menuOpenerRef.current?.focus();
          }}
        >
          <span />
          <span />
        </button>
        <div className="full-screen-navigation-content">
          <div className="full-screen-navigation-links">
            {navigationLinks.map(({ label, href }, index) => (
              <a
                className="full-screen-navigation-link"
                href={href}
                onClick={closeMenu}
                key={label}
                style={{ transitionDelay: menuOpen ? `${index * 70}ms` : '0ms' }}
              >
                <span className="full-screen-navigation-index">{String(index + 1).padStart(2, '0')}</span>
                <span>{label}</span>
              </a>
            ))}
          </div>
          <div className="full-screen-navigation-actions">
            <a href="#login" onClick={closeMenu}>Login</a>
            <a href="#register" onClick={closeMenu}>Get Start</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
