import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../css/Work.css'
import '../css/NotFound.css'

import Preloader from '../components/Preloader';
import WorkHero, { prefersReducedMotion } from '../components/WorkHero.jsx';
import Footer from '../components/Footer.jsx'
import { usePageMeta, SITE_NAME } from '../components/usePageMeta';

gsap.registerPlugin(ScrollTrigger);

// Where to go instead, set out like the list view on the Work page.
const LINKS = [
    { label: "Projects", note: "Selected work", to: "/projects" },
    { label: "Services", note: "What we make", to: "/services" },
    { label: "About", note: "Who we are", to: "/about" },
    { label: "Contact", note: "Get in touch", to: "/contact" },
];

export default function NotFound() {
    const pageRef = useRef(null);
    const sheetRef = useRef(null);

    // The app answers every unknown address with this page, so keep it out
    // of search results.
    usePageMeta({
        title: `Page not found | ${SITE_NAME}`,
        description: "This page doesn't exist, or it has moved.",
        path: window.location.pathname,
        noindex: true,
    });

    // The hero stays pinned (CSS sticky) while the sheet slides up over it;
    // as it's covered, the hero sinks back and fades into the dark.
    useEffect(() => {
        const hero = pageRef.current?.querySelector('.work-hero');
        const sheet = sheetRef.current;
        if (!hero || !sheet || prefersReducedMotion()) return;

        const tween = gsap.to(hero, {
            scale: 0.92,
            opacity: 0.25,
            ease: 'none',
            scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top top', scrub: true },
        });

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, []);

    return (
        <div ref={pageRef} className='work-page not-found-page'>
            <Preloader />
            <WorkHero words={["Page", "not found"]} />

            <section ref={sheetRef} className="not-found-sheet" data-navbar-theme="light" aria-label="Where to go instead">
                <div className="best-work-head">
                    <h2>404</h2>
                    <p>This page doesn't exist, or it has moved. Here's where to go instead.</p>
                </div>
                <ol className="work-list">
                    {LINKS.map((link, i) => (
                        <li key={link.to} style={{ "--i": i }}>
                            <a href={link.to} className="work-row">
                                <span className="work-row-num">{String(i + 1).padStart(2, "0")}</span>
                                <span className="work-row-title">{link.label}</span>
                                <span className="work-row-cat">{link.note}</span>
                                <span className="work-row-arrow" aria-hidden="true">→</span>
                            </a>
                        </li>
                    ))}
                </ol>
            </section>

            <Footer dark />
        </div>
    )
}
