import { useEffect, useRef, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import '../css/PortraitStudio.css';
import { ReactComponent as LogoSvg } from '../img/logos/portrait_studio_logo.svg';
// Shared with scripts/portraitstudio-meta.js, which bakes these tags into the static HTML for link previews
import seo from '../data/portraitStudioSeo.json';

//IMAGES
import PhotoTrio from '../img/portraitstudio/Baby-Shower-86.jpg';
import PhotoPortrait from '../img/portraitstudio/Baby-Shower-85.jpg';
import PhotoPrints from '../img/portraitstudio/Baby-Shower-84.jpg';
import PhotoPair from '../img/portraitstudio/Baby-Shower-54.jpg';
import PhotoChildren from '../img/portraitstudio/Baby-Shower-6.jpg';

const PAGE_URL = seo.url;
const INSTAGRAM_URL = 'https://instagram.com/portraitstudio.to';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap';

const steps = [
    {
        title: 'The studio is set',
        text: 'We arrive ahead of your guests and build a lit portrait set: backdrop, studio lighting, and an on-site print station.',
    },
    {
        title: 'Directed and photographed',
        text: 'A professional photographer poses each guest or group and photographs them on a professional camera.',
    },
    {
        title: 'Printed in moments',
        text: 'The strongest frame is chosen and printed on premium paper, 4x6 or 5x7, in under a minute.',
    },
    {
        title: 'Presented in a folio',
        text: 'Every guest leaves with their portrait, presented in a folio to take home.',
    },
];

const differences = [
    {
        title: 'A photographer, not a button',
        text: 'Every portrait is directed by a professional who poses, adjusts, and takes the shot.',
    },
    {
        title: 'Studio lighting',
        text: 'A properly lit set, shaped for flattering editorial portraits rather than a flat ring light.',
    },
    {
        title: 'One curated print',
        text: 'We choose the finest frame, so each group takes home one exceptional portrait.',
    },
    {
        title: 'Premium paper',
        text: 'Prints that look and feel like a true portrait, made to be framed and kept.',
    },
    {
        title: 'Presented in a folio',
        text: 'Each print is handed over in a branded folio, so the evening leaves with every guest.',
    },
];

const experiences = [
    {
        name: 'Essential',
        duration: 'Three hours',
        summary: 'The classic studio experience. Directed portraits and a crisp print for every group, presented in our signature folio.',
        features: [
            'Two attendants',
            'Unlimited 4x6 prints, one per group',
            'Optional custom logo or border',
            'The Portrait Studio signature folios',
        ],
    },
    {
        name: 'Signature',
        duration: 'Three hours',
        featured: true,
        summary: 'Our most elevated experience. Larger luster prints, a border and folio designed around your brand, and a wall of the evening’s portraits.',
        features: [
            'Two attendants',
            '5x7 premium luster prints',
            'Custom border designed around your brand',
            'Folios branded to your event',
            'Print display wall for the evening’s portraits',
        ],
    },
    {
        name: 'Bespoke',
        duration: 'Tailored',
        summary: 'For larger, longer, or more unusual occasions. The studio, the prints, and the presentation are shaped around your event.',
        features: [
            'Session length planned around your event',
            'Print sizes and finishes chosen with you',
            'Border and folio design to your brief',
            'Suited to large-scale and multi-day events',
        ],
    },
];

const included = [
    'Two attendants running your studio',
    'A professional photographer directing every portrait',
    'A lit portrait set with backdrop and studio lighting',
    'Prints made on site in under a minute',
    'Every portrait delivered to the host by private link',
    'Setup completed before your guests arrive',
];

const guestBookFeatures = [
    'A second print of every group portrait, made for the book',
    'A keepsake album with blank pages for messages',
    'Prints finished with your names and event date',
    'Guests sign beside their portrait as they leave the set',
    'Pens, mounting and book styling handled by us',
    'The finished book is yours at the end of the night',
];

const reserveSteps = [
    'Send us your date, venue and guest count.',
    'We confirm availability and your experience.',
    'Your date is held once the agreement is signed.',
    'Closer to the day, we finalize your border and folio.',
];

const galleryPoints = [
    { title: 'Every portrait delivered', text: 'The complete set from the evening, sent to you once your event is over.' },
    { title: 'A private link', text: 'Shared with the event host only, never published for everyone to browse.' },
    { title: 'Shared on your terms', text: 'Pass it on to attendees, colleagues, or family as you see fit.' },
];

const occasions = ['Galas', 'Corporate events', 'Brand activations', 'Weddings', 'Launches'];

const faqs = [
    {
        question: 'How much space is needed?',
        answer: 'About 10 ft by 10 ft near a power outlet, ideally close to the reception but out of the main walkway.',
    },
    {
        question: 'What do you need for power?',
        answer: 'A single standard outlet near the set. We bring everything else.',
    },
    {
        question: 'How long does setup take?',
        answer: 'About an hour. We arrive early so the studio is ready before your guests are.',
    },
    {
        question: 'When during the evening does the studio run?',
        answer: 'Three hours of studio time typically spans cocktail hour into the early reception, so guests visit while they mingle.',
    },
    {
        question: 'How many guests can you photograph?',
        answer: 'Around 40–60 groups per hour, each directed, photographed, and printed.',
    },
];

const eventTypes = ['Gala', 'Corporate event', 'Brand activation', 'Wedding', 'Launch', 'Other'];

function Logo({ className = '' }) {
    // Cropped viewBox removes the artboard padding; colour follows CSS `color`
    return (
        <LogoSvg
            className={`tps-logo ${className}`.trim()}
            viewBox="168 378 746 352"
            id={undefined}
            role="img"
            title="The Portrait Studio"
        />
    );
}

// Event photo, cropped to its frame and shown in black and white by CSS.
// `position` sets object-position to keep faces in frame when the crop is tight.
function Photo({ src, alt, className = '', position }) {
    return (
        <div className={`tps-photo ${className}`.trim()}>
            <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                style={position ? { objectPosition: position } : undefined}
            />
        </div>
    );
}

function setMetaTag(attribute, key, content) {
    let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
    const created = !element;

    if (created) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
    }

    const previous = element.getAttribute('content');
    element.setAttribute('content', content);

    return () => {
        if (created) {
            element.remove();
        } else {
            element.setAttribute('content', previous);
        }
    };
}

function usePageHead() {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = seo.title;

        const canonical = document.head.querySelector('link[rel="canonical"]');
        const previousCanonical = canonical?.getAttribute('href');
        canonical?.setAttribute('href', PAGE_URL);

        let fontLink = document.head.querySelector(`link[href="${FONTS_URL}"]`);
        if (!fontLink) {
            fontLink = document.createElement('link');
            fontLink.rel = 'stylesheet';
            fontLink.href = FONTS_URL;
            document.head.appendChild(fontLink);
        }

        // Match the overscroll area to the page instead of the main site's cream
        const previousBackground = document.documentElement.style.backgroundColor;
        document.documentElement.style.backgroundColor = '#F9F8F4';

        const restoreTags = [
            setMetaTag('name', 'description', seo.description),
            setMetaTag('name', 'theme-color', '#F9F8F4'),
            setMetaTag('property', 'og:title', seo.title),
            setMetaTag('property', 'og:description', seo.description),
            setMetaTag('property', 'og:url', PAGE_URL),
            setMetaTag('property', 'og:site_name', seo.siteName),
            setMetaTag('property', 'og:image', seo.image),
            setMetaTag('name', 'twitter:title', seo.title),
            setMetaTag('name', 'twitter:description', seo.description),
            setMetaTag('name', 'twitter:image', seo.image),
        ];

        return () => {
            document.title = previousTitle;
            canonical?.setAttribute('href', previousCanonical);
            document.documentElement.style.backgroundColor = previousBackground;
            restoreTags.forEach(restore => restore());
        };
    }, []);
}

function useReveal(rootRef) {
    useEffect(() => {
        const elements = rootRef.current?.querySelectorAll('.tps-reveal') ?? [];

        if (!('IntersectionObserver' in window)) {
            elements.forEach(element => element.classList.add('is-visible'));
            return undefined;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

        elements.forEach(element => observer.observe(element));

        return () => observer.disconnect();
    }, [rootRef]);
}

function InquiryForm({ experience, onExperienceChange }) {
    const [state, handleSubmit] = useForm('mqppdwyw');

    if (state.succeeded) {
        return (
            <p className="tps-form__success" role="status">
                Thank you. We&apos;ll be in touch shortly about your event.
            </p>
        );
    }

    return (
        <form className="tps-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_subject" value="The Portrait Studio inquiry" />
            <input type="hidden" name="service" value="Portrait Studio" />

            <label className="tps-field">
                <span>Name</span>
                <input type="text" name="name" autoComplete="name" required />
            </label>
            <label className="tps-field">
                <span>Email</span>
                <input type="email" name="email" autoComplete="email" required />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="tps-form__error" />
            </label>
            <label className="tps-field">
                <span>Phone</span>
                <input type="tel" name="phone" autoComplete="tel" required />
                <ValidationError prefix="Phone" field="phone" errors={state.errors} className="tps-form__error" />
            </label>
            <label className="tps-field">
                <span>Event date</span>
                <input type="date" name="event_date" />
            </label>
            <label className="tps-field">
                <span>Event type</span>
                <select name="event_type" defaultValue="">
                    <option value="" disabled>Select</option>
                    {eventTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                    ))}
                </select>
            </label>
            <label className="tps-field">
                <span>Venue / location</span>
                <input type="text" name="venue" />
            </label>
            <label className="tps-field">
                <span>Approx. guests</span>
                <input type="text" name="guests" inputMode="numeric" />
            </label>
            <label className="tps-field">
                <span>Experience</span>
                <select name="experience" value={experience} onChange={event => onExperienceChange(event.target.value)}>
                    <option value="">Not sure yet</option>
                    {experiences.map(item => (
                        <option key={item.name} value={item.name}>{item.name}</option>
                    ))}
                </select>
            </label>
            <label className="tps-check tps-field--full">
                <input type="checkbox" name="guest_book" value="Yes" />
                <span>Add the Photo Guest Book</span>
            </label>
            <label className="tps-field tps-field--full">
                <span>Tell us about your event</span>
                <textarea name="message" rows="4" required></textarea>
            </label>

            <ValidationError errors={state.errors} className="tps-form__error tps-field--full" />

            <div className="tps-field--full tps-form__actions">
                <button type="submit" className="tps-btn tps-btn--gold" disabled={state.submitting}>
                    {state.submitting ? 'Sending' : 'Send Inquiry'}
                </button>
            </div>
        </form>
    );
}

export default function PortraitStudio() {
    const pageRef = useRef(null);
    const [experience, setExperience] = useState('');

    usePageHead();
    useReveal(pageRef);

    return (
        <div className="tps-page" ref={pageRef}>
            {/* ── Header ──────────────────────────────────────────── */}
            <header className="tps-header">
                <div className="tps-container tps-header__inner">
                    <a href="#top" className="tps-header__brand">The Portrait Studio</a>
                    <nav className="tps-header__nav" aria-label="Page sections">
                        <a href="#experience">The Experience</a>
                        <a href="#experiences">Experiences</a>
                        <a href="#faq">FAQ</a>
                    </nav>
                    <div className="tps-header__actions">
                        <a
                            href={INSTAGRAM_URL}
                            className="tps-header__social"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="The Portrait Studio on Instagram (@portraitstudio.to)"
                        >
                            <FontAwesomeIcon icon={faInstagram} />
                        </a>
                        <a href="#inquire" className="tps-header__cta">Inquire</a>
                    </div>
                </div>
            </header>

            <main id="top">
                {/* ── Hero ────────────────────────────────────────── */}
                <section className="tps-hero">
                    <div className="tps-container tps-hero__inner">
                        <span className="tps-label tps-reveal">A pop-up portrait studio for events</span>
                        <h1 className="tps-hero__logo tps-reveal" style={{ '--tps-delay': '150ms' }}>
                            <Logo />
                        </h1>
                        <p className="tps-hero__tagline tps-reveal" style={{ '--tps-delay': '350ms' }}>
                            Directed portraits, printed on the spot.
                        </p>
                        <p className="tps-hero__lede tps-reveal" style={{ '--tps-delay': '500ms' }}>
                            A lit portrait set at your event. Every guest is directed and photographed, then handed a premium print in a folio within a minute.
                        </p>
                        <a href="#inquire" className="tps-btn tps-reveal" style={{ '--tps-delay': '650ms' }}>Inquire</a>
                    </div>
                    <span className="tps-hero__cue" aria-hidden="true"></span>
                </section>

                <div className="tps-container tps-reveal">
                    <Photo
                        src={PhotoTrio}
                        alt="Three guests photographed together in front of the draped studio backdrop"
                        className="tps-photo--wide"
                        position="50% 30%"
                    />
                </div>

                {/* ── The experience ──────────────────────────────── */}
                <section className="tps-section" id="experience">
                    <div className="tps-container">
                        <header className="tps-heading tps-reveal">
                            <span className="tps-label">The Experience</span>
                            <h2 className="tps-title">From set to folio</h2>
                            <span className="tps-rule" aria-hidden="true"></span>
                        </header>

                        <ol className="tps-steps">
                            {steps.map((step, index) => (
                                <li className="tps-steps__item tps-reveal" key={step.title} style={{ '--tps-delay': `${index * 140}ms` }}>
                                    <span className="tps-steps__num">{['I', 'II', 'III', 'IV'][index]}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* ── Not a photo booth ───────────────────────────── */}
                <section className="tps-section tps-section--dark">
                    <div className="tps-container tps-difference">
                        <div className="tps-difference__media tps-reveal">
                            <Photo
                                src={PhotoPortrait}
                                alt="A guest's directed portrait against the draped studio backdrop"
                                position="50% 25%"
                            />
                        </div>

                        <div className="tps-difference__copy">
                            <header className="tps-heading tps-heading--left tps-reveal">
                                <span className="tps-label">The Difference</span>
                                <h2 className="tps-title">Not a photo booth</h2>
                                <span className="tps-rule" aria-hidden="true"></span>
                                <p className="tps-heading__intro">
                                    An editorial portrait session, run at the pace of your event.
                                </p>
                            </header>

                            <ul className="tps-difference__list">
                                {differences.map((item, index) => (
                                    <li className="tps-reveal" key={item.title} style={{ '--tps-delay': `${index * 100}ms` }}>
                                        <h3>{item.title}</h3>
                                        <p>{item.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* ── Experiences ─────────────────────────────────── */}
                <section className="tps-section" id="experiences">
                    <div className="tps-container">
                        <header className="tps-heading tps-reveal">
                            <span className="tps-label">The Experiences</span>
                            <h2 className="tps-title">Three ways to host the studio</h2>
                            <span className="tps-rule" aria-hidden="true"></span>
                        </header>

                        <div className="tps-experiences">
                            {experiences.map((item, index) => (
                                <article
                                    className={`tps-experience tps-reveal${item.featured ? ' tps-experience--featured' : ''}`}
                                    key={item.name}
                                    style={{ '--tps-delay': `${index * 160}ms` }}
                                >
                                    <span className="tps-label">{item.duration}</span>
                                    <h3 className="tps-experience__name">{item.name}</h3>
                                    <span className="tps-rule tps-rule--short" aria-hidden="true"></span>
                                    <p className="tps-experience__summary">{item.summary}</p>
                                    <ul>
                                        {item.features.map(feature => (
                                            <li key={feature}>{feature}</li>
                                        ))}
                                    </ul>
                                    <a href="#inquire" className="tps-btn tps-btn--gold" onClick={() => setExperience(item.name)}>
                                        Inquire
                                    </a>
                                </article>
                            ))}
                        </div>

                        <div className="tps-included tps-reveal">
                            <h3 className="tps-label">Included in every experience</h3>
                            <ul>
                                {included.map(item => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <article className="tps-addon tps-reveal" id="guest-book">
                            <header className="tps-addon__head">
                                <span className="tps-label">Add-on</span>
                                <h3 className="tps-addon__title">The Photo Guest Book</h3>
                                <span className="tps-addon__meta">Added to any experience</span>
                            </header>
                            <p className="tps-addon__summary">
                                A guest book your guests actually want to sign. Every portrait from the evening is printed a second time and placed in a keepsake album, and guests write their message right beside their own photo.
                            </p>
                            <ul>
                                {guestBookFeatures.map(item => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </article>

                        <div className="tps-experiences__note tps-reveal">
                            <p>Every event is tailored. Inquire for availability and pricing.</p>
                            <span>Additional hours available on request.</span>
                        </div>
                    </div>
                </section>

                {/* ── After the event ─────────────────────────────── */}
                <section className="tps-section tps-section--flush" id="after">
                    <div className="tps-container tps-after">
                        <div className="tps-after__copy">
                            <header className="tps-heading tps-heading--left tps-reveal">
                                <span className="tps-label">After the Event</span>
                                <h2 className="tps-title">The full collection, delivered</h2>
                                <span className="tps-rule" aria-hidden="true"></span>
                                <p className="tps-heading__intro">
                                    The print is only the beginning. Once the night is over, every portrait from the evening is delivered to you through a private link, so you decide how and where they&apos;re shared.
                                </p>
                            </header>

                            <ul className="tps-after__list">
                                {galleryPoints.map((point, index) => (
                                    <li className="tps-reveal" key={point.title} style={{ '--tps-delay': `${index * 120}ms` }}>
                                        <h3>{point.title}</h3>
                                        <p>{point.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="tps-after__media tps-reveal">
                            <Photo
                                src={PhotoPrints}
                                alt="Finished portrait prints from the evening laid out on a table"
                            />
                        </div>
                    </div>
                </section>

                {/* ── Ideal for ───────────────────────────────────── */}
                <section className="tps-section tps-section--flush">
                    <div className="tps-container">
                        <header className="tps-heading tps-reveal">
                            <span className="tps-label">Ideal For</span>
                        </header>
                        <ul className="tps-occasions tps-reveal">
                            {occasions.map(occasion => (
                                <li key={occasion}>{occasion}</li>
                            ))}
                        </ul>

                        <div className="tps-gallery">
                            <Photo
                                src={PhotoPair}
                                alt="Two guests embracing at a baby shower portrait session"
                                className="tps-reveal"
                                position="52% 50%"
                            />
                            <Photo
                                src={PhotoChildren}
                                alt="Two children smiling in front of the studio backdrop"
                                className="tps-reveal tps-gallery__offset"
                                position="50% 35%"
                            />
                        </div>
                    </div>
                </section>

                {/* ── FAQ ─────────────────────────────────────────── */}
                <section className="tps-section" id="faq">
                    <div className="tps-container tps-faq">
                        <header className="tps-heading tps-heading--left tps-reveal">
                            <span className="tps-label">Questions</span>
                            <h2 className="tps-title">The details</h2>
                            <span className="tps-rule" aria-hidden="true"></span>
                        </header>

                        <div className="tps-faq__list tps-reveal">
                            {faqs.map(faq => (
                                <details className="tps-faq__item" key={faq.question}>
                                    <summary>
                                        <span>{faq.question}</span>
                                        <span className="tps-faq__icon" aria-hidden="true"></span>
                                    </summary>
                                    <p>{faq.answer}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Inquire ─────────────────────────────────────── */}
                <section className="tps-section tps-section--dark tps-inquire" id="inquire">
                    <div className="tps-container">
                        <div className="tps-inquire__logo tps-reveal">
                            <Logo />
                        </div>
                        <header className="tps-heading tps-reveal">
                            <span className="tps-label">Inquire</span>
                            <h2 className="tps-title">Host the studio</h2>
                            <p className="tps-heading__intro">
                                Tell us about your event and we&apos;ll be in touch with availability and a tailored proposal.
                            </p>
                        </header>

                        <div className="tps-reserve tps-reveal">
                            <h3 className="tps-label">Reserving your date</h3>
                            <ol>
                                {reserveSteps.map((step, index) => (
                                    <li key={step}>
                                        <span className="tps-reserve__num">{String(index + 1).padStart(2, '0')}</span>
                                        {step}
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="tps-reveal">
                            <InquiryForm experience={experience} onExperienceChange={setExperience} />
                        </div>
                    </div>
                </section>
            </main>

            {/* ── Footer ──────────────────────────────────────────── */}
            <footer className="tps-footer">
                <div className="tps-container tps-footer__inner">
                    <span>&copy; {new Date().getFullYear()} The Portrait Studio</span>
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                        Instagram @portraitstudio.to
                    </a>
                    <span>
                        by <a href="https://www.kmixc.com">Kmixc Studio</a>
                    </span>
                </div>
            </footer>
        </div>
    );
}
