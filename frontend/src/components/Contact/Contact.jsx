import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './Contact.css';

function Contact() {
  const [isMounted, setIsMounted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState('');

  useEffect(() => {
    if (!isMounted) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsClosing(true);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted || !isClosing) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeoutId = window.setTimeout(() => {
      setIsMounted(false);
      setIsClosing(false);
    }, prefersReducedMotion ? 0 : 650);

    return () => window.clearTimeout(timeoutId);
  }, [isMounted, isClosing]);

  const openForm = () => {
    setSubmissionMessage('');
    setIsClosing(false);
    setIsMounted(true);
  };

  const closeForm = () => {
    setIsClosing(true);
  };

  const submitForm = (event) => {
    event.preventDefault();
    setSubmissionMessage('Form delivery is not connected yet. Please contact us directly to send your inquiry.');
  };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="contact-cta">
        <h2 id="contact-heading">
          Let’s Build
          <br />
          Better Together
        </h2>
        <p>
          Extend your delivery capacity with dependable technical expertise,
          <br className="contact-desktop-break" />
          seamless white-label collaboration, and a team built for long-term partnerships.
        </p>
        <button className="contact-start-button" type="button" onClick={openForm}>
          <span>Start a</span>
          <span>Conversation</span>
        </button>
      </div>

      {isMounted && createPortal(
        <div
          className={`contact-overlay${isClosing ? ' is-closing' : ''}`}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <div
            className="contact-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-heading"
          >
            <button
              className="contact-close-button"
              type="button"
              onClick={closeForm}
              aria-label="Close contact form"
            >
              ×
            </button>

            <div className="contact-dialog-title">
              <h2 id="contact-dialog-heading">
                <span className="contact-marquee-group">
                  <span className="contact-marquee-symbol" aria-hidden="true">✳</span>
                  Let’s talk about your project
                </span>
                <span className="contact-marquee-group" aria-hidden="true">
                  <span className="contact-marquee-symbol">✳</span>
                  Let’s talk about your project
                </span>
              </h2>
            </div>

            <form className="contact-form" onSubmit={submitForm}>
              <div className="contact-fields">
                <label className="contact-field">
                  <span>Full name <b>*</b></span>
                  <input name="name" type="text" autoComplete="name" placeholder="Jane Cooper" required />
                </label>

                <label className="contact-field">
                  <span>Work email <b>*</b></span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@agency.com"
                    required
                  />
                </label>

                <label className="contact-field contact-field-wide">
                  <span>How can we help?</span>
                  <select name="service" defaultValue="">
                    <option value="" disabled>Pick what you need</option>
                    <option value="branding">Branding and design</option>
                    <option value="web-development">Web development</option>
                    <option value="digital-product">Digital product</option>
                    <option value="white-label">White-label partnership</option>
                    <option value="other">Something else</option>
                  </select>
                </label>

                <label className="contact-field contact-field-wide">
                  <span>Project details <b>*</b></span>
                  <textarea name="details" placeholder="Tell us about your project..." rows="3" required />
                </label>
              </div>

              <div className="contact-submit-area">
                <button className="contact-submit-button" type="submit">
                  <span>Submit</span>
                  <span aria-hidden="true">↗</span>
                </button>
                <p>We’ll use your details only to respond to your inquiry.</p>
              </div>
              {submissionMessage && (
                <p className="contact-form-notice" role="status">{submissionMessage}</p>
              )}
            </form>

            <div className="contact-dialog-footer">
              <span>TrendzUP Media</span>
              <span>Let’s make something meaningful.</span>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}

export default Contact;
