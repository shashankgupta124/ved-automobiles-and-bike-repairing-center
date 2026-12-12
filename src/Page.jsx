import { Fragment, useEffect, useRef, useState } from 'react';
import business from './business.json';
import {
    contact,
    SectionTitle,
    TextLines,
    DirectionsLink,
    WorkshopIcon,
    HeroWheel,
    formatText,
    mapQuery,
    directionsUrl,
    photoPath,
    toSlug,
    revealDelay,
} from './UI';

// All page sections are grouped below in the same order as the website.
const { content } = business;
const common = content.common;
const { phone, whatsapp } = contact;

export default function Page({ photos, onImageError }) {
    return (
        <main>
            <Hero />
            <Marquee />
            <Services />
            <Brands />
            <Parts />
            <WhyVisit />
            <Steps />
            <Gallery photos={photos} onImageError={onImageError} />
            <Trust />
            <Location />
            <Faq />
        </main>
    );
}

// ==================== HERO ====================
function Hero() {
    const text = content.hero;

    return (
        <section className="hero" id="home" aria-labelledby="hero-title">
            <div className="hero__grid" aria-hidden="true" />
            <div className="hero__glow" aria-hidden="true" />
            <div className="grain" aria-hidden="true" />
            <div className="wrap hero__in">
                <div>
                    <span className="loc-pill fade-up" data-testid="hero-location-indicator">
                        <i>
                            <svg viewBox="0 0 24 24" fill="#090B0F" aria-hidden="true">
                                <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                            </svg>
                        </i>
                        {text.location}
                    </span>
                    <h1 className="h1" id="hero-title" data-testid="hero-heading">
                        <span className="line">
                            <span>{text.heading[0]}</span>
                        </span>
                        <span className="line">
                            <span className="stroke">{text.heading[1]}</span>
                        </span>
                        <span className="line">
                            <span>
                                {text.heading[2]} <span className="o">{text.headingJoiner}</span>
                            </span>
                        </span>
                        <span className="line">
                            <span className="o">{text.heading[3]}</span>
                        </span>
                    </h1>
                    <p className="highlight fade-up d1" data-testid="hero-highlight">
                        {text.highlight}
                    </p>
                    <p className="sub fade-up d1">{formatText(text.description)}</p>
                    <div className="ctas fade-up d2">
                        <DirectionsLink arrow testId="hero-directions-btn" />
                        <a className="btn btn--ghost" href="#services" data-testid="hero-services-btn">
                            {text.servicesButton}
                        </a>
                        <a className="btn btn--ghost" href="#parts" data-testid="hero-parts-btn">
                            {text.partsButton}
                        </a>
                        {phone && (
                            <a className="btn btn--ghost" href={`tel:+${phone}`} data-testid="hero-call-btn">
                                {common.callNow}
                            </a>
                        )}
                    </div>
                    <div className="hero__meta fade-up d3">
                        {text.meta.map((item) => (
                            <div key={item.label}>
                                {item.label}
                                <strong>{item.value}</strong>
                            </div>
                        ))}
                    </div>
                </div>
                <HeroWheel />
            </div>
            <div className="scroll-cue" aria-hidden="true" />
        </section>
    );
}

// ==================== MARQUEE ====================
function Marquee() {
    return (
        <div className="marquee" aria-hidden="true">
            <div className="marquee__track">
                {[...content.marquee, ...content.marquee].map((label, index) => (
                    <span key={index}>{label}</span>
                ))}
            </div>
        </div>
    );
}

// ==================== SERVICES ====================
function Services() {
    const text = content.services;

    return (
        <section className="sec services" id="services" aria-labelledby="services-title">
            <div className="wrap">
                <SectionTitle section={text} id="services-title" />
                <div className="bento" id="serviceGrid" data-testid="services-grid">
                    {business.services
                        .filter((service) => service.show)
                        .map((service, index) => (
                            <article
                                className={`card rv${revealDelay(index + 1)}`}
                                key={service.title}
                                data-testid={`service-card-${index + 1}`}
                            >
                                <div className="card__top">
                                    <div className="card__ic">
                                        <WorkshopIcon name={service.icon} />
                                    </div>
                                    <span className="card__no">{String(index + 1).padStart(2, '0')}</span>
                                </div>
                                <div>
                                    <h3>{service.title}</h3>
                                    <p>{service.text}</p>
                                </div>
                            </article>
                        ))}
                    <article className="card card--cta rv" data-testid="services-cta-card">
                        <div>
                            <h3>{text.ctaTitle}</h3>
                            <p>{text.ctaText}</p>
                        </div>
                        <DirectionsLink testId="services-directions-btn" />
                    </article>
                </div>
                <p className="note" data-testid="services-note">
                    {text.note}
                </p>
            </div>
        </section>
    );
}

// ==================== BRANDS ====================
function Brands() {
    const text = content.brands;

    return (
        <section className="sec brands" id="brands" aria-labelledby="brands-title">
            <div className="grain" aria-hidden="true" />
            <div className="wrap" style={{ position: 'relative' }}>
                <SectionTitle section={text} id="brands-title" />
                <div className="brand-grid" id="brandGrid" data-testid="brands-grid">
                    {business.brands.map((brand, index) => {
                        const name = typeof brand === 'string' ? brand : brand.name;
                        const image = typeof brand === 'object' ? brand.image : '';
                        return (
                            <article
                                className={`bcard rv${index ? ` rv-d${Math.min(index, 3)}` : ''}`}
                                key={name}
                                data-testid={`brand-card-${toSlug(name)}`}
                            >
                                {image ? (
                                    <img
                                        src={photoPath(image)}
                                        alt={formatText(text.imageAlt, { brand: name })}
                                        loading="lazy"
                                        className="brand-logo-img"
                                    />
                                ) : (
                                    <svg
                                        className="bcard__wheel"
                                        viewBox="0 0 100 100"
                                        fill="none"
                                        stroke="var(--accent)"
                                        strokeWidth="2"
                                        aria-hidden="true"
                                    >
                                        <circle cx="50" cy="50" r="46" />
                                        <circle cx="50" cy="50" r="34" />
                                        <circle cx="50" cy="50" r="8" />
                                        <path d="M50 16v68M16 50h68M26 26l48 48M74 26 26 74" />
                                    </svg>
                                )}
                                <div className="bcard__top">
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                    <span>{text.category}</span>
                                </div>
                                <div>
                                    <h3 className="bcard__name">
                                        {name.toUpperCase()}
                                        <span />
                                    </h3>
                                    <p className="bcard__sub">{text.description}</p>
                                </div>
                            </article>
                        );
                    })}
                </div>
                <p className="disclaimer" data-testid="brands-disclaimer">
                    {text.disclaimer}
                </p>
            </div>
        </section>
    );
}

// ==================== SPARE PARTS ====================
function Parts() {
    const text = content.parts;
    return (
        <section className="sec parts" id="parts" aria-labelledby="parts-title">
            <div className="wrap">
                <SectionTitle section={text} id="parts-title" />
                <div className="parts-grid" id="partsGrid" data-testid="parts-grid">
                    {business.parts
                        .filter((part) => part.show)
                        .map((part, index) => (
                            <article
                                className={`pcard rv${revealDelay(index + 1)}`}
                                key={part.title}
                                data-testid={`part-card-${index + 1}`}
                            >
                                <div className="pcard__art">
                                    <WorkshopIcon name={part.icon} strokeWidth={1.4} />
                                </div>
                                <div className="pcard__body">
                                    <h3>{part.title}</h3>
                                    <p>{part.text}</p>
                                </div>
                            </article>
                        ))}
                </div>
                <div className="parts-cta rv">
                    <div>
                        <h3>{text.ctaTitle}</h3>
                        <p>{text.ctaText}</p>
                    </div>
                    <a
                        className="btn btn--dark"
                        href={phone ? `tel:+${phone}` : '#contact'}
                        data-testid="parts-enquire-btn"
                    >
                        {text.button}
                    </a>
                </div>
            </div>
        </section>
    );
}

// ==================== WHY VISIT ====================
function WhyVisit() {
    return (
        <section className="sec why" id="why" aria-labelledby="why-title">
            <div className="grain" aria-hidden="true" />
            <div className="wrap" style={{ position: 'relative' }}>
                <SectionTitle section={content.why} id="why-title" />
                <div className="why-list">
                    {content.why.items.map((item, index) => (
                        <div className="why-row rv" key={item.title} data-testid={`why-${index + 1}`}>
                            <span className="n">{String(index + 1).padStart(2, '0')}</span>
                            <h3>{item.title}</h3>
                            <p>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ==================== VISITOR STEPS ====================
function Steps() {
    return (
        <section className="sec steps-sec" id="help" aria-labelledby="help-title">
            <div className="wrap">
                <SectionTitle section={content.steps} id="help-title" />
                <div className="steps">
                    <div className="road" aria-hidden="true" />
                    {content.steps.items.map((item, index) => (
                        <div
                            className={`step rv${index ? ` rv-d${Math.min(index, 3)}` : ''}`}
                            key={item.title}
                            data-testid={`step-${index + 1}`}
                        >
                            <div className="step__badge">
                                <b>{index + 1}</b>
                            </div>
                            <div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ==================== GALLERY ====================
function Gallery({ photos, onImageError }) {
    if (!photos.length) return null;
    return (
        <section className="sec gallery" id="gallery" aria-labelledby="gallery-title">
            <div className="wrap">
                <SectionTitle section={content.gallery} id="gallery-title" />
                <div className="gal" id="galleryGrid" data-testid="gallery-grid">
                    {photos.map((photo, index) => (
                        <figure key={photo.src} className={`rv${revealDelay(index)}`}>
                            <img
                                src={photoPath(photo.src)}
                                alt={photo.alt}
                                loading="lazy"
                                onError={() => onImageError(photo.src)}
                            />
                            {photo.caption && <figcaption>{photo.caption}</figcaption>}
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ==================== CUSTOMER TRUST ====================
function Trust() {
    const text = content.trust;
    return (
        <section className="trust" id="trust" aria-labelledby="trust-title">
            <div className="wrap trust__in rv">
                <div>
                    <h2 id="trust-title">{text.title}</h2>
                    {business.showRating && business.rating && (
                        <div className="rating" data-testid="google-rating">
                            <span className="stars" aria-hidden="true">
                                ★★★★★
                            </span>
                            <span>
                                {formatText(text.ratingText, {
                                    reviews: business.reviewCount === 1 ? text.reviewSingular : text.reviewPlural,
                                })}
                            </span>
                        </div>
                    )}
                </div>
                <div className="contact-row">
                    {business.googleReviewUrl && (
                        <a
                            className="btn btn--dark"
                            href={business.googleReviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="google-review-btn"
                        >
                            {text.reviewButton}
                        </a>
                    )}
                    <DirectionsLink className="btn btn--dark" testId="trust-maps-btn">
                        {text.mapsButton}
                    </DirectionsLink>
                </div>
            </div>
        </section>
    );
}

// ==================== LOCATION & COPY ADDRESS ====================
function Location() {
    const text = content.location;
    const [copied, setCopied] = useState(false);
    const timer = useRef(null);
    useEffect(() => () => clearTimeout(timer.current), []);

    const copyAddress = async () => {
        let successful = false;
        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(business.address);
                successful = true;
            } catch {
                /* Try the fallback when clipboard permission is denied. */
            }
        }
        if (!successful) {
            const previousFocus = document.activeElement;
            const element = document.createElement('textarea');
            element.value = business.address;
            element.style.position = 'fixed';
            element.style.opacity = '0';
            document.body.appendChild(element);
            try {
                element.focus();
                element.select();
                successful = document.execCommand('copy');
            } catch {
                /* The visible address remains available for manual copying. */
            } finally {
                element.remove();
                previousFocus?.focus({ preventScroll: true });
            }
        }
        clearTimeout(timer.current);
        setCopied(successful);
        if (successful) timer.current = setTimeout(() => setCopied(false), 2200);
    };

    return (
        <section className="sec location" id="location" aria-labelledby="location-title">
            <div className="wrap">
                <SectionTitle section={text} id="location-title" leadClassName="lead location-lead" />
                <div className="loc-grid" id="contact">
                    <div className="addr-card rv">
                        <div>
                            <p className="kv">{text.addressLabel}</p>
                            <address className="addr" id="addressText" data-testid="address-text">
                                {business.address}
                            </address>
                        </div>
                        <div className="addr-actions">
                            <DirectionsLink arrow testId="location-directions-btn" />
                            <button
                                className={`copy-btn${copied ? ' ok' : ''}`}
                                id="copyBtn"
                                type="button"
                                onClick={copyAddress}
                                data-testid="copy-address-btn"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    aria-hidden="true"
                                >
                                    <rect x="9" y="9" width="12" height="12" rx="2" />
                                    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
                                </svg>
                                <span aria-live="polite">{copied ? text.copiedButton : text.copyButton}</span>
                            </button>
                        </div>
                        {phone || whatsapp ? (
                            <div>
                                <p className="kv">{text.contactLabel}</p>
                                <div className="contact-row">
                                    {phone && (
                                        <a
                                            className="btn btn--ghost"
                                            href={`tel:+${phone}`}
                                            data-testid="location-call-btn"
                                        >
                                            {common.callNow}
                                        </a>
                                    )}
                                    {whatsapp && (
                                        <a
                                            className="btn btn--wa"
                                            href={`https://wa.me/${whatsapp}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            data-testid="location-whatsapp-btn"
                                        >
                                            {common.whatsapp}
                                        </a>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <p className="no-contact">{text.noContact}</p>
                        )}
                    </div>
                    <div className="map rv rv-d1">
                        <iframe
                            id="mapFrame"
                            src={`https://www.google.com/maps?q=${mapQuery()}&output=embed`}
                            title={formatText(text.mapTitle)}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            data-testid="google-map"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

// ==================== FAQ ====================
function Faq() {
    const text = content.faq;
    const contactType = phone && whatsapp ? 'both' : phone ? 'phone' : whatsapp ? 'whatsapp' : 'none';
    return (
        <section className="sec faq" id="faq" aria-labelledby="faq-title">
            <div className="wrap faq-grid">
                <div className="rv">
                    <span className="eyebrow">{text.eyebrow}</span>
                    <h2 className="h2" id="faq-title">
                        <TextLines lines={text.title} />
                    </h2>
                </div>
                <div className="rv rv-d1">
                    {text.items.map((item, index) => {
                        const answer = item.type === 'contact' ? text.contact[contactType] : item.answer;
                        return (
                            <details key={item.question} data-testid={`faq-${index + 1}`}>
                                <summary>
                                    {item.question}
                                    <span className="pm" aria-hidden="true" />
                                </summary>
                                <div className="ans">
                                    {item.type === 'directions'
                                        ? answer.split('{directions}').map((part, partIndex) => (
                                              <Fragment key={partIndex}>
                                                  {partIndex > 0 && (
                                                      <a
                                                          href={directionsUrl()}
                                                          target="_blank"
                                                          rel="noopener noreferrer"
                                                      >
                                                          {common.directions}
                                                      </a>
                                                  )}
                                                  {formatText(part)}
                                              </Fragment>
                                          ))
                                        : formatText(answer)}
                                </div>
                            </details>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
