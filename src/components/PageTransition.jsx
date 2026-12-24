import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import '../css/PageTransition.css';
import { coverPage, revealPage } from './pageReveal';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Give the heading font a moment, so the opening isn't drawn in a fallback.
function fontReady() {
    if (!document.fonts?.load) return Promise.resolve();
    return Promise.race([
        document.fonts.load('500 100px "Inter Tight"').catch(() => { }),
        new Promise((resolve) => setTimeout(resolve, 700)),
    ]);
}

// Two moments, one set of panels:
//   the opening   on a first visit, "Kmixc ——— Studio" draws in, then lifts
//   the curtain   between pages, the panels sweep up over the old page, App
//                 swaps in the new one (onCovered), then they lift off it
//
// `location` is where the visitor is going, `shown` is the page on screen, and
// `ready` is the path of the last page that finished loading.
// With `skipOpening`, the first page shows as soon as it has loaded.
export default function PageTransition({ location, shown, ready, onCovered, skipOpening = false }) {
    const rootRef = useRef(null);
    const signRef = useRef(null);
    const timeline = useRef(null);
    const phase = useRef('covered'); // covered | covering | open
    const quietStart = useRef(skipOpening);
    const [opened, setOpened] = useState(skipOpening);

    // The opening
    useLayoutEffect(() => {
        coverPage();
        const sign = signRef.current;

        if (quietStart.current) return undefined;

        if (reducedMotion()) {
            sign.style.visibility = 'visible';
            setOpened(true);
            return undefined;
        }

        let cancelled = false;
        let intro = null;
        fontReady().then(() => {
            if (cancelled) return;
            const words = sign.querySelectorAll('.curtain-word > span');
            const line = sign.querySelector('.curtain-line');
            sign.style.visibility = 'visible';
            intro = gsap.timeline({ onComplete: () => setOpened(true) })
                .fromTo(words, { yPercent: 105 }, { yPercent: 0, duration: 0.8, stagger: 0.08, ease: 'expo.out' })
                .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'expo.inOut' }, 0.15)
                .to({}, { duration: 0.15 });
        });

        return () => {
            cancelled = true;
            intro?.kill();
        };
    }, []);

    // Cover the old page, then let App swap it
    useLayoutEffect(() => {
        if (location === shown) return;

        const samePage = location.pathname === shown.pathname;
        if (samePage && phase.current === 'covering') {
            // Went back before the curtain closed: lift it from where it is.
            timeline.current?.kill();
            phase.current = 'covered';
        }
        if (samePage || phase.current === 'covered' || reducedMotion()) {
            onCovered(location);
            return;
        }

        const root = rootRef.current;
        const [accent, panel] = root.querySelectorAll('.curtain-panel');
        timeline.current?.kill();
        if (phase.current === 'open') {
            gsap.set([accent, panel], { yPercent: 100 });
            signRef.current.style.display = 'none';
        }
        phase.current = 'covering';
        root.classList.add('is-active');
        coverPage();
        timeline.current = gsap.timeline({
            onComplete: () => {
                phase.current = 'covered';
                onCovered(location);
            },
        })
            .to(accent, { yPercent: 0, duration: 0.45, ease: 'power3.inOut' })
            .to(panel, { yPercent: 0, duration: 0.45, ease: 'power3.inOut' }, 0.08);
    }, [location, shown, onCovered]);

    // Lift once the new page is there
    useEffect(() => {
        const arrived = ready === shown.pathname && shown.pathname === location.pathname;
        if (!opened || !arrived || phase.current !== 'covered') return;

        const root = rootRef.current;
        const [accent, panel] = root.querySelectorAll('.curtain-panel');
        phase.current = 'open';
        // Off first, so the navbar can see the page under the curtain.
        root.classList.remove('is-active');
        revealPage();

        if (quietStart.current && !reducedMotion()) {
            quietStart.current = false;
            gsap.set([panel, signRef.current, accent], { yPercent: -100 });
            return;
        }
        if (reducedMotion()) {
            gsap.set([accent, panel, signRef.current], { autoAlpha: 0 });
            return;
        }
        timeline.current = gsap.timeline()
            .to([panel, signRef.current], { yPercent: -100, duration: 0.6, ease: 'power3.inOut' })
            .to(accent, { yPercent: -100, duration: 0.6, ease: 'power3.inOut' }, 0.08);
    }, [ready, shown, location, opened]);

    useEffect(() => () => {
        timeline.current?.kill();
        revealPage();
    }, []);

    return (
        <div ref={rootRef} className="curtain is-active" aria-hidden="true">
            <div className="curtain-panel curtain-panel--accent" />
            <div className="curtain-panel" />
            <div ref={signRef} className="curtain-sign">
                <span className="curtain-word"><span>Kmixc</span></span>
                <span className="curtain-line" />
                <span className="curtain-word"><span>Studio</span></span>
            </div>
        </div>
    );
}
