import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import '../css/Work.css';
import '../css/ServiceSections.css';
import '../css/WebsiteDevelopment.css';

// SITE SCREENSHOTS
import MillworxThumb from '../img/web_dev/millworx_thumb.png';
import WolffThumb from '../img/web_dev/wolff_thumb.png';
import KimsThumb from '../img/web_dev/kimscharacters_thumb.png';
import CGRThumb from '../img/web_dev/cgr_thumb.png';
import AftrmrktThumb from '../img/web_dev/aftrmrkt_thumb.png';
import CedoniaThumb from '../img/web_dev/cedonia_thumb.png';

// SITE TOURS
import CedoniaTour from '../img/web_dev/cedonia_tour.mp4';

// COMPONENTS
import Footer from '../components/Footer.jsx';
import { useInViewPlayback } from '../components/useInViewPlayback';

// GSAP
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const timelineSteps = [
    {
        step: '01',
        title: 'Discovery & brief',
        description: 'We learn your business, goals and audience. Together we define the project scope, sitemap and success metrics before anything else.',
    },
    {
        step: '02',
        title: 'Wireframes',
        description: 'Low-fidelity layouts map out content hierarchy and user flow, so the structure is set before any visual design begins.',
    },
    {
        step: '03',
        title: 'Visual mockup',
        description: "High-fidelity designs in your brand's colours, typography and identity, refined until every detail feels right.",
    },
    {
        step: '04',
        title: 'Client review',
        description: 'You review, give feedback, and we refine. Nothing moves to build until you sign off.',
    },
    {
        step: '05',
        title: 'Development',
        description: 'Clean, performant code brings the approved design to life, responsive on every device and optimised for speed.',
    },
    {
        step: '06',
        title: 'Testing & QA',
        description: 'We test across browsers and devices, catch edge cases, and make sure everything works before go-live.',
    },
    {
        step: '07',
        title: 'Launch',
        description: 'Deployment, DNS and post-launch monitoring. We handle it all and stay on call so your go-live is seamless.',
    },
];

// Sites we've built, linking out to the live versions, newest first. Only the
// ones marked `show` appear for now; the rest come back once they're refreshed.
// With an odd number shown, the first runs full width. A `video` is a looping
// scroll through the site, with the screenshot as its poster.
const websites = [
    { href: 'https://cedonia.vercel.app/', image: CedoniaThumb, video: CedoniaTour, title: 'Cedonia', category: 'CNC machining', show: true },
    { href: 'https://www.aftrmrkt.club/', image: AftrmrktThumb, title: 'AFTRMRKT', category: 'Automotive culture' },
    { href: 'https://www.wolfflandscaping.ca/', image: WolffThumb, title: 'WOLFF', category: 'Landscape design', show: true },
    { href: 'https://millworx.vercel.app/', image: MillworxThumb, title: 'Millworx', category: 'Luxury millwork', show: true },
    { href: 'https://cgrcanada.com/', image: CGRThumb, title: 'CGR Canada', category: 'Architectural glasswork' },
    { href: 'https://www.kimscharacters.com/', image: KimsThumb, title: 'Kimscharacters', category: 'Events & entertainment' },
];

const SHOWN_SITES = websites.filter((site) => site.show);

// A beat after the page is revealed (PageTransition.jsx) before the title rises.
const INTRO_DELAY = 0.2;

const services = [
    {
        title: 'Website design',
        description: 'Every pixel aligned to your brand. We design interfaces that are both beautiful and purposeful.',
        deliverables: ['Custom UI/UX design', 'Brand alignment', 'Mobile-first layouts', 'High-fidelity mockups'],
    },
    {
        title: 'React development',
        description: 'Fast, modular and maintainable. We build with React and ship clean code that lasts.',
        deliverables: ['React / Vite builds', 'Component architecture', 'CMS integration', 'API & form handling'],
    },
    {
        title: 'Performance',
        description: 'We obsess over load times, Core Web Vitals and every millisecond that keeps visitors engaged.',
        deliverables: ['Core Web Vitals', 'Image optimization', 'Bundle reduction', 'Sub-2s load times'],
    },
    {
        title: 'SEO foundations',
        description: 'Built to be found. Semantic structure, local optimization and schema markup from day one.',
        deliverables: ['Semantic markup', 'Local SEO setup', 'Schema / structured data', 'On-page optimization'],
    },
];

const whyPoints = [
    {
        title: 'Fast turnaround',
        body: 'Most projects go live 3–6 weeks after the first call, without compromising on quality.',
    },
    {
        title: 'Built to convert',
        body: 'Every layout decision is mapped to a conversion goal before design starts. Not just aesthetics.',
    },
    {
        title: 'Clean code',
        body: 'Hand-written React or vanilla JS. No page builders, no plugin dependencies, no bloat.',
    },
    {
        title: 'One point of contact',
        body: 'You work directly with the designer and developer. No account managers, no middlemen.',
    },
];

function SiteTour({ src, poster }) {
    const videoRef = useInViewPlayback();
    return (
        <video ref={videoRef} src={src} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
    );
}

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

export default function WebsiteDevelopment() {
    // Timeline refs: the line fills and the dots light up as you scroll.
    const trackRef = useRef(null);
    const lineFillRef = useRef(null);
    const dotRefs = useRef([]);
    const cardRefs = useRef([]);

    const introRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // ── Timeline ──
            gsap.to(lineFillRef.current, {
                height: '100%',
                ease: 'none',
                scrollTrigger: {
                    trigger: trackRef.current,
                    start: 'top 60%',
                    end: 'bottom 55%',
                    scrub: 0.5,
                },
            });

            dotRefs.current.forEach((dot) => {
                if (!dot) return;
                ScrollTrigger.create({
                    trigger: dot,
                    start: 'top 60%',
                    onEnter: () => dot.classList.add('active'),
                    onLeaveBack: () => dot.classList.remove('active'),
                });
            });

            cardRefs.current.forEach((card, i) => {
                if (!card) return;
                const isLeft = i % 2 === 0;
                gsap.fromTo(
                    card,
                    { opacity: 0, x: isLeft ? -50 : 50 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.7,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 82%',
                        },
                    }
                );
            });

            // ── INTRO word-highlight + line-split reveal ──────────────────────
            if (introRef.current) {
                const words = introRef.current.querySelectorAll('.intro-word');
                words.forEach((word, i) => {
                    // Initial state: hidden below the overflow mask
                    gsap.set(word, { y: '115%' });

                    // One-time slide-up reveal (line-split effect)
                    gsap.to(word, {
                        y: '0%',
                        duration: 0.95,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: word,
                            start: 'top 90%',
                            toggleActions: 'play reverse play reverse',
                        },
                    });

                    // Scrubbed colour: each word passes through orange on its way
                    // from muted to full ink
                    const tl = gsap.timeline();
                    tl.fromTo(word,
                        { color: 'rgba(247, 245, 240, 0.22)' },
                        { color: '#ff7000', ease: 'none', duration: 1 }
                    ).to(word,
                        { color: 'rgba(247, 245, 240, 1)', ease: 'none', duration: 1 }
                    );
                    ScrollTrigger.create({
                        trigger: word,
                        start: 'top 72%',
                        end: 'top 30%',
                        scrub: 0.4,
                        animation: tl,
                    });
                });
            }
        });

        return () => {
            ctx.revert();
        };
    }, []);

    return (
        <div className="webdev-page">
            <div className="work-page sp-page wd-body">
                <section className="wd-hero" data-navbar-theme="light" style={{ '--intro-delay': `${INTRO_DELAY}s` }}>
                    <p className="wd-hero-lede">
                        Design and development under one roof. Most projects go live 3–6 weeks after the first call.
                    </p>
                    <h1 className="work-hero-title">
                        <span className="work-hero-word"><span>Websites</span></span>
                        <span className="work-hero-line" aria-hidden="true" />
                        <span className="work-hero-word"><span>that work</span></span>
                    </h1>
                </section>

                {/* ── Intro: words brighten as they scroll past ── */}
                <section className="wd-intro" ref={introRef} data-navbar-theme="light">
                    <p>
                        {"Your website is your brand's most powerful asset. We create modern digital experiences that look great, perform seamlessly, and help turn visitors into clients."
                            .split(' ')
                            .map((word, i) => (
                                <span key={i} className="intro-word-outer">
                                    <span className="intro-word">{word}</span>
                                </span>
                            ))}
                    </p>
                </section>

                {/* ── Process timeline ── */}
                <section className="sp-section wd-timeline" data-navbar-theme="light">
                    <div className="best-work-head">
                        <h2>From mockup to launch</h2>
                        <p>Seven steps, and you sign off on the design before anything gets built.</p>
                    </div>

                    <div className="webdev-timeline__track" ref={trackRef}>
                        <div className="webdev-timeline__line">
                            <div className="webdev-timeline__line-fill" ref={lineFillRef}></div>
                        </div>

                        {timelineSteps.map((item, i) => {
                            const content = (
                                <div
                                    className={`webdev-timeline__content webdev-timeline__content--${i % 2 === 0 ? 'left' : 'right'}`}
                                    ref={el => cardRefs.current[i] = el}
                                >
                                    <span className="webdev-timeline__step-num">{item.step}</span>
                                    <h3 className="webdev-timeline__title">{item.title}</h3>
                                    <p className="webdev-timeline__desc">{item.description}</p>
                                </div>
                            );
                            const empty = <div className="webdev-timeline__content webdev-timeline__content--empty"></div>;
                            return (
                                <div className="webdev-timeline__step" key={item.step}>
                                    {i % 2 === 0 ? content : empty}
                                    <div className="webdev-timeline__dot-wrap">
                                        <div className="webdev-timeline__dot" ref={el => dotRefs.current[i] = el}></div>
                                    </div>
                                    {i % 2 === 0 ? empty : content}
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* ── Sites we've built ── */}
                <section className="sp-section" data-navbar-theme="light" aria-labelledby="wd-sites-title">
                    <div className="best-work-head">
                        <h2 id="wd-sites-title">What we've built</h2>
                        <p>Each one opens the live site in a new tab.</p>
                    </div>
                    <ul className="wd-sites">
                        {SHOWN_SITES.map((site, i) => (
                            <li
                                key={site.title}
                                style={{ '--i': i }}
                                className={i === 0 && SHOWN_SITES.length % 2 === 1 ? 'is-lead' : undefined}
                            >
                                <a href={site.href} className="wd-site" target="_blank" rel="noopener noreferrer">
                                    <span className="wd-site-frame">
                                        {site.video ? (
                                            <SiteTour src={site.video} poster={site.image} />
                                        ) : (
                                            <img src={site.image} alt={`The ${site.title} website`} loading="lazy" decoding="async" />
                                        )}
                                    </span>
                                    <span className="wd-site-info">
                                        <span className="wd-site-title">{site.title}</span>
                                        <span className="wd-site-cat">{site.category} <span aria-hidden="true">↗</span></span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ── Services ── */}
                <section className="sp-section" data-navbar-theme="light" aria-labelledby="wd-services-title">
                    <div className="best-work-head">
                        <h2 id="wd-services-title">What we do</h2>
                    </div>
                    <ul className="sp-rows">
                        {services.map((svc) => (
                            <li key={svc.title} className="sp-row">
                                <h3>{svc.title}</h3>
                                <div className="wd-service-body">
                                    <p>{svc.description}</p>
                                    <ul>
                                        {svc.deliverables.map((item) => <li key={item}>{item}</li>)}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ── Why us ── */}
                <section className="sp-section" data-navbar-theme="light" aria-labelledby="wd-why-title">
                    <div className="best-work-head">
                        <h2 id="wd-why-title">No templates. No excuses.</h2>
                        <p>Design, development and strategy under one roof, so nothing gets lost in translation.</p>
                    </div>
                    <ul className="sp-cols sp-cols--4">
                        {whyPoints.map((pt) => (
                            <li key={pt.title} className="sp-col">
                                <h3>{pt.title}</h3>
                                <p>{pt.body}</p>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* ── Closing card ── */}
                <section className="sp-section" data-navbar-theme="light">
                    <Link to="/contact" className="sp-cta">
                        <h2>Let's build something great.</h2>
                        <div className="sp-cta-foot">
                            <p>Tell us about your project and we'll get back to you within 24 hours.</p>
                            <p className="sp-cta-notes">No commitment required · Based in Ontario, Canada</p>
                        </div>
                        <span className="sp-cta-link">Start a project <span aria-hidden="true">→</span></span>
                    </Link>
                </section>

                <Footer dark />
            </div>
        </div>
    );
}


