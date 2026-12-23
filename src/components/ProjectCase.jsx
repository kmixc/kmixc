import { useEffect, useRef } from 'react';
import '../css/ProjectCase.css'

import MillworxShop from '../assets/img/projects/millworx/millworx22.jpg'
import MillworxBench from '../assets/img/projects/millworx/millworx20.jpg'
import MillworxKitchen from '../assets/img/projects/millworx/millworx7.jpg'
import StarcommStorefront from '../assets/img/projects/starcomm/1.jpg'
import StarcommInterview from '../assets/img/projects/starcomm/2.jpg'
import StarcommScreens from '../assets/img/projects/starcomm/12.jpg'

// How a project comes together, told through one real job.
// The copy follows each project's case study in src/data/projects.json.
const CASES = {
    millworx: {
        name: 'Millworx',
        intro: "Here's how that went for Millworx, a custom millwork shop.",
        route: '/projects/millworx',
        steps: [
            {
                stage: 'The brief',
                text: 'Millworx wanted a brand that matched the precision and craftsmanship behind every piece they build.',
                image: MillworxShop,
                alt: 'The Millworx shop floor, with cabinets part-built across the benches',
            },
            {
                stage: 'The shoot',
                text: 'We filmed in their workshop: macro details of the joinery, slow, deliberate camera moves and the natural light of the shop.',
                image: MillworxBench,
                alt: 'A Millworx craftsman checking a cabinet box at his bench',
            },
            {
                stage: 'The library',
                text: 'They came away with a full library of video and photography, from the shop floor to finished installations.',
                image: MillworxKitchen,
                alt: 'A finished Millworx kitchen with a dark island and oak counter',
            },
        ],
    },
    starcomm: {
        name: 'Starcomm',
        intro: "Here's how that went for Starcomm Technologies.",
        route: '/projects/starcomm',
        steps: [
            {
                stage: 'The brief',
                text: 'Starcomm installed the technology for Watermelon Dental, a new practice in Bolton, Ontario, and wanted the owner to tell other practices what working with them is like.',
                image: StarcommStorefront,
                alt: 'The Watermelon Dental storefront in Bolton, Ontario',
            },
            {
                stage: 'The shoot',
                text: 'We built the film around a sit-down interview with Dr. Sanjukta Mohanta, cut with the practice itself: the storefront, the themed rooms and the screens.',
                image: StarcommInterview,
                alt: 'Dr. Sanjukta Mohanta speaking during her interview at the clinic',
            },
            {
                stage: 'The film',
                text: "Her best lines come up as full-screen quotes in the clinic's own colours, next to the Starcomm team at work.",
                image: StarcommScreens,
                alt: 'A Starcomm technician showing a welcome screen in a treatment room',
            },
        ],
    },
};

export default function ProjectCase({ project = 'millworx' }) {
    const { name, intro, route, steps } = CASES[project];

    const ref = useRef(null);

    // The frames open once, when the section comes into view.
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                el.classList.add('is-in');
                observer.disconnect();
            }
        }, { threshold: 0.2 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={ref} className="home-case" data-navbar-theme="light" aria-labelledby="home-case-title">
            <div className="home-case-head">
                <h2 id="home-case-title">How a project comes together</h2>
                <p>Every project moves from a brief to a shoot to the finished work. {intro}</p>
            </div>

            <ol className="home-case-steps">
                {steps.map((step, i) => (
                    <li key={step.stage} className="home-case-step" style={{ '--i': i }}>
                        <figure className="home-case-frame">
                            <img src={step.image} alt={step.alt} loading="lazy" decoding="async" />
                        </figure>
                        <h3>{step.stage}</h3>
                        <p>{step.text}</p>
                    </li>
                ))}
            </ol>

            <div className="home-case-foot">
                <a href={route} className="home-case-link">
                    See the {name} project <span aria-hidden="true">→</span>
                </a>
            </div>
        </section>
    );
}
