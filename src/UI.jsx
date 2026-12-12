import { Fragment, useEffect, useRef, useState } from 'react';
import business from './business.json';

// Shared controls, text/URL helpers and SVG artwork.
const { content } = business;
const common = content.common;
export const contact = {
    phone: String(business.phone || '').replace(/\D/g, ''),
    whatsapp: String(business.whatsapp || '').replace(/\D/g, ''),
};
const { phone } = contact;

// ==================== HEADER & MOBILE MENU ====================
export function Header({ hasGallery }) {
    const [open, setOpen] = useState(false);
    const links = visibleLinks(hasGallery).filter((link) => link.header);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.classList.toggle('menu-open', open);
        if (open) document.body.style.overflow = 'hidden';
        const closeOnEscape = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', closeOnEscape);

        return () => {
            document.body.classList.remove('menu-open');
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [open]);
    return (
        <>
            <div className="progress" id="progress" aria-hidden="true" />
            <header className="header" id="header">
                <div className="wrap header__in">
                    <BrandMark />
                    <nav className="nav" aria-label={common.mainNavigation}>
                        {links.map((link) => (
                            <a href={link.href} key={link.href} data-testid={`nav-${toSlug(link.label)}`}>
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <div className="header-actions">
                        <DirectionsLink arrow testId="header-directions-btn" />
                        <button
                            type="button"
                            className="burger"
                            id="burger"
                            aria-label={open ? common.closeMenu : common.openMenu}
                            aria-expanded={open}
                            aria-controls="drawer"
                            onClick={() => setOpen((value) => !value)}
                            data-testid="mobile-menu-toggle"
                        >
                            <span />
                            <span />
                        </button>
                    </div>
                </div>
            </header>
            <div className="drawer" id="drawer" aria-hidden={!open}>
                <nav aria-label={common.mobileNavigation}>
                    {links.map((link, index) => (
                        <a
                            href={link.href}
                            onClick={() => setOpen(false)}
                            key={link.href}
                            data-testid={`mnav-${toSlug(link.label)}`}
                        >
                            {link.label}
                            <span>{String(index + 1).padStart(2, '0')}</span>
                        </a>
                    ))}
                </nav>
                <DirectionsLink testId="drawer-directions-btn" />
                <p className="addr-mini">{business.address}</p>
            </div>
        </>
    );
}

// ==================== FOOTER & MOBILE ACTION BAR ====================
export function Footer({ hasGallery }) {
    const text = content.footer;
    return (
        <footer className="footer">
            <div className="wrap">
                <div className="foot-top">
                    <div>
                        <BrandMark inFooter />
                        <p className="footer-summary">{text.summary}</p>
                    </div>
                    <div>
                        <h4>{text.exploreLabel}</h4>
                        <ul>
                            {visibleLinks(hasGallery).map((link) => (
                                <li key={link.href}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4>{text.visitLabel}</h4>
                        <p className="footer-address">{business.address}</p>
                        <DirectionsLink testId="footer-directions-btn" />
                    </div>
                </div>
                <div className="wordmark" aria-hidden="true">
                    {text.wordmark[0]}
                    <span>{text.wordmark[1]}</span>
                    {text.wordmark[2]}
                </div>
                <div className="foot-bot">
                    <span data-testid="copyright">
                        {formatText(text.copyright, { year: new Date().getFullYear() })}
                    </span>
                    <span>{text.location}</span>
                </div>
            </div>
        </footer>
    );
}

export function MobileDock() {
    return (
        <div className="dock" id="dock">
            <DirectionsLink testId="dock-directions-btn" />
            {phone && (
                <a className="btn btn--ghost" href={`tel:+${phone}`} data-testid="dock-call-btn">
                    {common.call}
                </a>
            )}
        </div>
    );
}

// ==================== SHARED UI & TEXT HELPERS ====================
export function SectionTitle({ section, id, leadClassName = 'lead' }) {
    return (
        <div className="sec-head">
            <div className="rv">
                <span className="eyebrow">{section.eyebrow}</span>
                <h2 className="h2" id={id}>
                    <TextLines lines={section.title} />
                </h2>
            </div>
            <p className={`${leadClassName} rv rv-d1`}>{formatText(section.lead)}</p>
        </div>
    );
}

export function TextLines({ lines }) {
    return lines.map((line, index) => (
        <Fragment key={index}>
            {index > 0 && <br />}
            {line}
        </Fragment>
    ));
}

export function DirectionsLink({ children = common.directions, className = 'btn', arrow = false, testId }) {
    return (
        <a className={className} href={directionsUrl()} target="_blank" rel="noopener noreferrer" data-testid={testId}>
            {children}
            {arrow && (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M3 11l18-8-8 18-2-8-8-2z" />
                </svg>
            )}
        </a>
    );
}

function BrandMark({ inFooter = false }) {
    return (
        <a
            href="#home"
            className="brand"
            aria-label={formatText(common.homeLabel)}
            data-testid={inFooter ? 'footer-brand' : 'brand-logo'}
            style={inFooter ? { marginBottom: '1rem' } : undefined}
        >
            <svg viewBox="0 0 64 64" aria-hidden="true">
                <path d="M32 3 57 17.5v29L32 61 7 46.5v-29z" fill="#111827" stroke="var(--accent)" strokeWidth="3" />
                <path d="M19 21h8l5 15 5-15h8L35.5 45h-7z" fill="var(--accent)" />
            </svg>
            <span>
                <b>{business.branding.top}</b>
                <small>{business.branding.bottom}</small>
            </span>
        </a>
    );
}

// Placeholders such as {name} and {address} reuse business details without HTML.
export function formatText(text, values = {}) {
    return text.replace(/\{(\w+)\}/g, (placeholder, key) => values[key] ?? business[key] ?? placeholder);
}

const visibleLinks = (hasGallery) => content.navigation.filter((link) => link.href !== '#gallery' || hasGallery);
export const mapQuery = () => encodeURIComponent(`${business.name}, ${business.address}`);
export const directionsUrl = () => `https://www.google.com/maps/dir/?api=1&destination=${mapQuery()}`;
export const photoPath = (filename) => (filename.startsWith('/') ? filename : `/images/${filename}`);
export const toSlug = (text) =>
    String(text)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
export const revealDelay = (index) => (index % 3 ? ` rv-d${index % 3}` : '');

// ==================== SVG ICONS & HERO WHEEL ====================
const ICONS = {
    bike: (
        <>
            <circle cx="5" cy="16.5" r="3.5" />
            <circle cx="19" cy="16.5" r="3.5" />
            <path d="M5 16.5h4.5l2.5-4h5l2 4M8 10h5l1.5 2M15.5 7H18l1.5 4" />
            <path d="M9 10c0-1.5 1-2.5 2.5-2.5H13" />
        </>
    ),
    body: (
        <>
            <path d="M2 16a10 10 0 0 1 20 0" />
            <path d="M6 16a6 6 0 0 1 12 0M2 16h4M18 16h4" />
        </>
    ),
    mirror: (
        <>
            <ellipse cx="9" cy="8" rx="6" ry="4" />
            <path d="M13 11l5 9M16 20h4" />
        </>
    ),
    nut: (
        <>
            <path d="M12 2 20.5 7v10L12 22 3.5 17V7z" />
            <circle cx="12" cy="12" r="3.5" />
        </>
    ),
    spark: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
    gear: (
        <>
            <circle cx="12" cy="12" r="3" />
            <circle cx="12" cy="12" r="7" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
        </>
    ),
    wrench: (
        <path
            d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.6-2.6a4 4 0 0 0-5-5L2 10l8-8z"
            transform="scale(.9) translate(1 1)"
        />
    ),
    brake: (
        <>
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 3a9 9 0 0 1 9 9" />
        </>
    ),
    engine: <path d="M4 9h3l2-2h5l2 2h2v3h2v-2h1v6h-1v-2h-2v3h-3l-2 2H9l-2-2H4z" />,
    battery: (
        <>
            <rect x="3" y="7" width="16" height="11" rx="2" />
            <path d="M21 11v3M7 12.5h4M9 10.5v4M14 12.5h2" />
        </>
    ),
    check: (
        <>
            <path d="M9 12l2 2 4-4" />
            <circle cx="12" cy="12" r="9" />
        </>
    ),
};

export function WorkshopIcon({ name = 'check', strokeWidth = 1.8 }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {ICONS[name] || ICONS.check}
        </svg>
    );
}

export function HeroWheel() {
    return (
        <div className="wheel-stage" id="wheelStage" aria-hidden="true">
            <div className="wheel-tilt" id="wheelTilt">
                <div className="wheel-in" style={{ position: 'absolute', inset: 0 }}>
                    <svg viewBox="0 0 400 400" className="spin-r">
                        <g fill="none" stroke="var(--accent)" strokeWidth="2">
                            <circle cx="200" cy="200" r="194" strokeOpacity=".25" strokeDasharray="2 10" />
                        </g>
                        <g stroke="var(--accent)" strokeWidth="3">
                            <line x1="200" y1="4" x2="200" y2="22" />
                            <line x1="200" y1="378" x2="200" y2="396" />
                            <line x1="4" y1="200" x2="22" y2="200" />
                            <line x1="378" y1="200" x2="396" y2="200" />
                        </g>
                    </svg>
                    <svg viewBox="0 0 400 400" className="spin">
                        <defs>
                            <radialGradient id="tyre" cx="50%" cy="50%" r="50%">
                                <stop offset="80%" stopColor="#1f2937" />
                                <stop offset="100%" stopColor="#0b0e14" />
                            </radialGradient>
                        </defs>
                        <circle cx="200" cy="200" r="172" fill="url(#tyre)" />
                        <circle
                            cx="200"
                            cy="200"
                            r="172"
                            fill="none"
                            stroke="#2d3748"
                            strokeWidth="22"
                            strokeDasharray="6 8"
                        />
                        <circle cx="200" cy="200" r="134" fill="#090B0F" stroke="#374151" strokeWidth="3" />
                        <circle cx="200" cy="200" r="96" fill="none" stroke="var(--accent)" strokeWidth="3" />
                        <g fill="#111827" stroke="var(--accent)" strokeWidth="1.5">
                            {[
                                [200, 130],
                                [200, 270],
                                [130, 200],
                                [270, 200],
                                [150.5, 150.5],
                                [249.5, 249.5],
                                [249.5, 150.5],
                                [150.5, 249.5],
                            ].map(([cx, cy]) => (
                                <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" />
                            ))}
                        </g>
                        <g stroke="#9CA3AF" strokeWidth="5" strokeLinecap="round">
                            <line x1="200" y1="200" x2="200" y2="70" />
                            <line x1="200" y1="200" x2="312.6" y2="265" />
                            <line x1="200" y1="200" x2="87.4" y2="265" />
                            <line x1="200" y1="200" x2="312.6" y2="135" />
                            <line x1="200" y1="200" x2="87.4" y2="135" />
                            <line x1="200" y1="200" x2="200" y2="330" />
                        </g>
                        <circle cx="200" cy="200" r="38" fill="var(--accent)" />
                        <path d="M200 176 221 188v24l-21 12-21-12v-24z" fill="#090B0F" />
                        <circle cx="200" cy="200" r="7" fill="var(--accent)" />
                    </svg>
                </div>
                <span className="tag tag--a">
                    <b>●</b> {content.hero.wheelLocation}
                </span>
                <span className="tag tag--b">
                    {content.hero.wheelLabels[0]} <b>/</b> {content.hero.wheelLabels[1]}
                </span>
            </div>
        </div>
    );
}

// ==================== BACK TO TOP ====================
export function BackToTop() {
    const scrollToTop = () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? 'instant' : 'smooth',
        });
    };

    return (
        <button
            type="button"
            id="backToTop"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label={common.backToTop}
            title={common.backToTop}
            data-testid="back-to-top-btn"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
        </button>
    );
}

// ==================== THEME COLOR PICKER ====================
const themeStorageKey = 'ved-theme-color';

function applyTheme(preset) {
    const root = document.documentElement;
    const hex = preset.color.slice(1);
    const rgb = [0, 2, 4].map((position) => parseInt(hex.slice(position, position + 2), 16)).join(', ');
    root.style.setProperty('--accent', preset.color);
    root.style.setProperty('--accent-dark', preset.darkColor);
    root.style.setProperty('--accent-rgb', rgb);
    root.dataset.theme = preset.id;
}

export function ThemePicker() {
    const presets = business.themePresets;
    const [selected, setSelected] = useState('orange');
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);
    const triggerRef = useRef(null);

    // Start server rendering and hydration with orange, then restore the browser preference.
    useEffect(() => {
        let saved;
        try {
            saved = window.localStorage.getItem(themeStorageKey);
        } catch {
            // Storage may be unavailable; the picker still works for this visit.
        }
        const preset = presets.find((item) => item.id === saved) || presets.find((item) => item.id === 'orange');
        applyTheme(preset);
        setSelected(preset.id);
    }, [presets]);

    useEffect(() => {
        if (!open) return;
        const closeOutside = (event) => {
            if (!containerRef.current?.contains(event.target)) setOpen(false);
        };
        const closeOnEscape = (event) => {
            if (event.key === 'Escape') {
                setOpen(false);
                triggerRef.current?.focus();
            }
        };
        document.addEventListener('click', closeOutside);
        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.removeEventListener('click', closeOutside);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [open]);

    const selectTheme = (preset) => {
        applyTheme(preset);
        setSelected(preset.id);
        try {
            window.localStorage.setItem(themeStorageKey, preset.id);
        } catch {
            // Apply the selection even when it cannot be saved.
        }
    };

    return (
        <div className="theme-picker" ref={containerRef}>
            <button
                ref={triggerRef}
                type="button"
                className="theme-picker__toggle"
                aria-label={common.themePicker}
                title={common.themePicker}
                aria-expanded={open}
                aria-controls="theme-picker-panel"
                onClick={() => setOpen((value) => !value)}
                data-testid="theme-picker-toggle"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 22a10 10 0 1 1 10-10 4 4 0 0 1-4 4h-2a2 2 0 0 0-2 2 2 2 0 0 1-2 4Z" />
                    <circle cx="7.5" cy="10" r="0.7" fill="currentColor" />
                    <circle cx="10" cy="6.5" r="0.7" fill="currentColor" />
                    <circle cx="15" cy="6.5" r="0.7" fill="currentColor" />
                    <circle cx="17.5" cy="10" r="0.7" fill="currentColor" />
                </svg>
            </button>
            <div
                id="theme-picker-panel"
                className="theme-picker__panel"
                role="group"
                aria-label={common.themePicker}
                hidden={!open}
            >
                {presets.map((preset) => (
                    <button
                        key={preset.id}
                        type="button"
                        className="theme-picker__option"
                        aria-pressed={selected === preset.id}
                        onClick={() => selectTheme(preset)}
                        data-testid={`theme-option-${preset.id}`}
                    >
                        <span
                            className="theme-picker__swatch"
                            style={{ backgroundColor: preset.color }}
                            aria-hidden="true"
                        >
                            {selected === preset.id ? '✓' : ''}
                        </span>
                        <span>{preset.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
