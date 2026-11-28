import { useEffect, useRef, useState } from 'react';
import './Trusted_brand.css';

const brandBands = [
  {
    direction: 'left',
    speed: '31s',
    brands: [
      { name: 'Moët & Chandon', domain: 'moet.com' },
      { name: 'Coinbase', domain: 'coinbase.com' },
      { name: 'Airbnb', domain: 'airbnb.com' },
      { name: 'Apple', domain: 'apple.com' },
      { name: 'Epiphany RBC', domain: 'epiphanyrbc.com' },
      { name: 'Discord', domain: 'discord.com' },
      { name: 'PayPal', domain: 'paypal.com' },
      { name: 'American Express', domain: 'americanexpress.com' },
    ],
  },
  {
    direction: 'right',
    speed: '39s',
    brands: [
      { name: 'Pernod Ricard', domain: 'pernod-ricard.com' },
      { name: 'Google', domain: 'google.com' },
      { name: 'YouTube', domain: 'youtube.com' },
      { name: 'Uber', domain: 'uber.com' },
      { name: 'Meta', domain: 'meta.com' },
      { name: 'Citi', domain: 'citi.com' },
      { name: 'The July', domain: 'thejuly.com' },
      { name: 'Amazon', domain: 'amazon.com' },
    ],
  },
  {
    direction: 'left',
    speed: '27s',
    brands: [
      { name: 'WhatsApp', domain: 'whatsapp.com' },
      { name: 'NielsenIQ', domain: 'nielseniq.com' },
      { name: 'HP', domain: 'hp.com' },
      { name: 'AnswerLab', domain: 'answerlab.com' },
      { name: 'Starbucks', domain: 'starbucks.com' },
      { name: 'Schiphol', domain: 'schiphol.nl' },
      { name: 'Volvo', domain: 'volvocars.com' },
      { name: 'Samsung', domain: 'samsung.com' },
    ],
  },
];

function Trusted_brand() {
  const previousScrollY = useRef(0);
  const [scrollDirection, setScrollDirection] = useState('down');

  useEffect(() => {
    previousScrollY.current = window.scrollY;
    let frameId = 0;

    const updateScrollDirection = () => {
      frameId = 0;
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - previousScrollY.current;

      if (Math.abs(difference) > 2) {
        setScrollDirection(difference < 0 ? 'up' : 'down');
        previousScrollY.current = currentScrollY;
      }
    };

    const handleScroll = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(updateScrollDirection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      className="trusted-brand-section"
      data-scroll-direction={scrollDirection}
      aria-labelledby="trusted-brand-heading"
    >
      <h2 className="trusted-brand-heading" id="trusted-brand-heading">
        Brands that choose
        <br />
        TrendzUP Media
      </h2>

      <div className="trusted-brand-bands">
        {brandBands.map((band, bandIndex) => (
          <div
            className={`trusted-brand-band trusted-brand-band-${band.direction}`}
            key={bandIndex}
            style={{ '--band-speed': band.speed }}
          >
            <div className="trusted-brand-track" aria-hidden="true">
              {[...band.brands, ...band.brands].map((brand, index) => (
                <span className="trusted-brand-pill" key={`${brand.name}-${index}`}>
                  <span className="trusted-brand-mark" aria-hidden="true">
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${brand.domain}&sz=128`}
                      alt=""
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.hidden = true;
                        event.currentTarget.nextElementSibling.hidden = false;
                      }}
                    />
                    <span className="trusted-brand-fallback" hidden>
                      {brand.name
                        .split(/\s+/)
                        .map((word) => word[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                  </span>
                  <span className="trusted-brand-name">{brand.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="trusted-brand-sr-only">
        Trusted by brands including{' '}
        {brandBands.flatMap((band) => band.brands.map((brand) => brand.name)).join(', ')}.
      </p>
    </section>
  );
}

export default Trusted_brand;
