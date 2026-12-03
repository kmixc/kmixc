import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import '../css/Work.css'

//IMAGES (lightweight copies, used for the moving hero and the project grid)
import MillworxImg from '../img/work_thumbs/Millworx-1.webp'
import LzImg from '../img/work_thumbs/Event-3.webp'
import YogaImg from '../img/work_thumbs/Yoga.webp'
import FacilityImg from '../img/work_thumbs/Event.webp'
import CopernicusImg from '../img/work_thumbs/Event-4.webp'
import JdrfImg from '../img/work_thumbs/Event-5.webp'
import LululemonImg from '../img/work_thumbs/Event-6.webp'
import SlammedImg from '../img/work_thumbs/Event-7.webp'
import ChamberImg from '../img/work_thumbs/chamberofcommerce1.webp'
import BmwImg from '../img/work_thumbs/brilliantmindedwomen11.webp'
import CgrImg from '../img/work_thumbs/cgr_cover.webp'
import TommyImg from '../img/work_thumbs/Special_Event_1.webp'
import MikeImg from '../img/work_thumbs/Special_Event_2.webp'
import JanineImg from '../img/work_thumbs/Special_Event_3.webp'
import RobertoImg from '../img/work_thumbs/Special_Event_4.webp'
import QueenImg from '../img/work_thumbs/Dental_1.webp'
import NorthYorkImg from '../img/work_thumbs/Dental_2.webp'
import LukaImg from '../img/work_thumbs/Dental_3.webp'
import WaterlooImg from '../img/work_thumbs/Dental_4.webp'
import LawrenceImg from '../img/work_thumbs/Dental_5.webp'
import DoorsImg from '../img/work_thumbs/thedoorsltd1.webp'
import FinkleImg from '../img/work_thumbs/Finkle.webp'
import ShipImg from '../img/work_thumbs/shipandzach14.webp'
import PasNormalImg from '../img/work_thumbs/pasnormalstudios-cover.webp'

//FULL-SIZE POSTERS + CLIPS (best work)
import PasNormalPoster from '../assets/img/projects/pas_normal_studios/4.jpg'
import MillworxPoster from '../img/client_imgs/Millworx-1.jpg'
import YogaPoster from '../img/client_imgs/Yoga.jpg'
import PasNormalVideo from '../img/videos/pasnormal_video.mp4'
import MillworxVideo from '../img/videos/millworx_video.mp4'
import YogaVideo from '../img/videos/pyc_video.mp4'

//COMPONENTS
import Preloader from '../components/Preloader';
import Footer from '../components/Footer.jsx'

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
    { key: "all", label: "All" },
    { key: "commercial", label: "Commercial" },
    { key: "events", label: "Events" },
    { key: "weddings", label: "Weddings" },
    { key: "construction", label: "Construction" },
];

const CATEGORY_LABEL = {
    commercial: "Commercial",
    events: "Event",
    weddings: "Wedding",
    construction: "Construction",
};

const allProjects = [
    { id: 25, title: "Pas Normal Studios", img: PasNormalImg, category: "commercial", route: "/projects/pas-normal-studios" },
    { id: 1, title: "Millworx", img: MillworxImg, category: "construction", route: "/projects/millworx" },
    { id: 2, title: "LZ World Tour", img: LzImg, category: "events", route: "/projects/lz-world-tour" },
    { id: 3, title: "Custom Glass Railings", img: CgrImg, category: "construction", route: "/projects/custom-glass-railings" },
    { id: 4, title: "Facility Plus", img: FacilityImg, category: "events", route: "/projects/facility-plus" },
    { id: 5, title: "Power Yoga Canada", img: YogaImg, category: "commercial", route: "/projects/power-yoga-canada" },
    { id: 6, title: "Tommy & Victoria", img: TommyImg, category: "weddings", route: "/projects/tommy-&-victoria" },
    { id: 7, title: "Mike & Brittany", img: MikeImg, category: "weddings", route: "/projects/mike-&-brittany" },
    { id: 8, title: "Janine & Lucas", img: JanineImg, category: "weddings", route: "/projects/janine-&-lucas" },
    { id: 9, title: "Roberto & Lorena", img: RobertoImg, category: "weddings", route: "/projects/roberto-&-lorena" },
    { id: 10, title: "Luka Dental Care", img: LukaImg, category: "commercial", route: "/projects/luka-dental-care" },
    { id: 11, title: "Queen Street Dental", img: QueenImg, category: "commercial", route: "/projects/queen-street-dental" },
    { id: 12, title: "North York Dental", img: NorthYorkImg, category: "commercial", route: "/projects/north-york-dental" },
    { id: 13, title: "Waterloo Family Dental", img: WaterlooImg, category: "commercial", route: "/projects/waterloo-family-dental" },
    { id: 14, title: "Dentistry On Lawrence", img: LawrenceImg, category: "commercial", route: "/projects/dentistry-on-lawrence" },
    { id: 16, title: "Finkle Street Tap & Grill", img: FinkleImg, category: "commercial", route: "/projects/finkle-street-tap-&-grill" },
    { id: 17, title: "Slammedenuff Sevierville", img: SlammedImg, category: "events", route: "/projects/slammedenuff-sevierville-2024" },
    { id: 18, title: "The Doors Ltd", img: DoorsImg, category: "construction", route: "/projects/the-doors-ltd" },
    { id: 19, title: "Copernicus Lodge Galaxy Ball", img: CopernicusImg, category: "events", route: "/projects/copernicus-lodge-galaxy-ball" },
    { id: 20, title: "Lululemon Madness", img: LululemonImg, category: "events", route: "/projects/lululemon-madness" },
    { id: 21, title: "JDRF Walk", img: JdrfImg, category: "events", route: "/projects/JDRF-walk" },
    { id: 22, title: "Chamber of Commerce", img: ChamberImg, category: "events", route: "/projects/chamber-of-commerce" },
    { id: 23, title: "Brilliant Minded Women", img: BmwImg, category: "events", route: "/projects/brilliant-minded-women" },
    { id: 24, title: "Ship & Zach", img: ShipImg, category: "weddings", route: "/projects/ship-&-zach" },
];

// Best work: one large frame, then two side by side. Swap entries here to change the picks.
const BEST_WORK = [
    { title: "Pas Normal Studios", category: "commercial", route: "/projects/pas-normal-studios", poster: PasNormalPoster, video: PasNormalVideo },
    { title: "Millworx", category: "construction", route: "/projects/millworx", poster: MillworxPoster, video: MillworxVideo },
    { title: "Power Yoga Canada", category: "commercial", route: "/projects/power-yoga-canada", poster: YogaPoster, video: YogaVideo },
];

// Hero rows: every project, split across three rows that drift in alternating directions.
const HERO_ROWS = [
    { speed: -22, items: allProjects.filter((_, i) => i % 3 === 0) },
    { speed: 16, items: allProjects.filter((_, i) => i % 3 === 1) },
    { speed: -28, items: allProjects.filter((_, i) => i % 3 === 2) },
];
const TILE_RATIOS = [1, 1.55, 1.2, 0.8, 1.78, 1.3];

// Time for the shared Preloader to clear before the hero title rises in.
const INTRO_DELAY = 2.3;

function prefersReducedMotion() {
    return typeof window !== "undefined"
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function WorkHero() {
    const heroRef = useRef(null);
    const rowRefs = useRef([]);

    useEffect(() => {
        const hero = heroRef.current;
        const rows = rowRefs.current.filter(Boolean);
        if (!hero || !rows.length || prefersReducedMotion()) return;

        const state = rows.map((row, i) => ({
            row,
            speed: HERO_ROWS[i].speed,
            x: HERO_ROWS[i].speed > 0 ? -row.scrollWidth / 4 : 0,
            v: HERO_ROWS[i].speed,
        }));

        let visible = true;
        let boost = 0;
        let lastY = window.scrollY;
        let last = performance.now();
        let frame;

        const onScroll = () => {
            boost = Math.min(boost + Math.abs(window.scrollY - lastY) * 0.08, 14);
            lastY = window.scrollY;
        };

        const tick = (now) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            boost *= 0.93;
            if (visible) {
                state.forEach((s) => {
                    const target = s.speed * (1 + boost);
                    s.v += (target - s.v) * 0.08;
                    s.x += s.v * dt;
                    const half = s.row.scrollWidth / 2;
                    if (s.x < -half) s.x += half;
                    if (s.x > 0) s.x -= half;
                    s.row.style.transform = `translate3d(${s.x}px, 0, 0)`;
                });
            }
            frame = requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
        });
        observer.observe(hero);
        window.addEventListener("scroll", onScroll, { passive: true });
        frame = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return (
        <section ref={heroRef} className="work-hero" data-navbar-theme="light" style={{ "--intro-delay": `${INTRO_DELAY}s` }}>
            <div className="work-hero-rows" aria-hidden="true">
                {HERO_ROWS.map((row, ri) => (
                    <div key={ri} className="work-hero-row" ref={(el) => (rowRefs.current[ri] = el)}>
                        {[0, 1].map((copy) =>
                            row.items.map((p, i) => (
                                <a
                                    key={`${copy}-${p.id}`}
                                    href={p.route}
                                    tabIndex={-1}
                                    className="work-hero-tile"
                                    style={{ aspectRatio: TILE_RATIOS[(i + ri * 2) % TILE_RATIOS.length] }}
                                >
                                    <img src={p.img} alt="" decoding="async" />
                                </a>
                            ))
                        )}
                    </div>
                ))}
            </div>
            <div className="work-hero-shade" />
            <h1 className="work-hero-title">
                <span className="work-hero-word"><span>Selected</span></span>
                <span className="work-hero-line" aria-hidden="true" />
                <span className="work-hero-word"><span>Work</span></span>
            </h1>
        </section>
    );
}

function BestWorkFrame({ project, large }) {
    const frameRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const frame = frameRef.current;
        const video = videoRef.current;
        if (!frame) return;

        const reduce = prefersReducedMotion();
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                frame.classList.add("is-in");
                if (video && !reduce) video.play().catch(() => {});
            } else if (video) {
                video.pause();
            }
        }, { threshold: 0.25 });
        observer.observe(frame);

        let tween;
        if (!reduce) {
            tween = gsap.fromTo(frame.querySelector(".best-frame-media"),
                { yPercent: -6 },
                {
                    yPercent: 6,
                    ease: "none",
                    scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
                });
        }

        return () => {
            observer.disconnect();
            if (tween) {
                tween.scrollTrigger?.kill();
                tween.kill();
            }
        };
    }, []);

    return (
        <a ref={frameRef} href={project.route} className={`best-frame${large ? " best-frame--large" : ""}`}>
            <div className="best-frame-media">
                <video
                    ref={videoRef}
                    src={project.video}
                    poster={project.poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                />
            </div>
            <div className="best-frame-info">
                <h3>{project.title}</h3>
                <span>{CATEGORY_LABEL[project.category]}</span>
            </div>
        </a>
    );
}

export default function Work() {
    const [activeCategory, setActiveCategory] = useState("all");

    const counts = CATEGORIES.reduce((acc, cat) => {
        acc[cat.key] = cat.key === "all"
            ? allProjects.length
            : allProjects.filter(p => p.category === cat.key).length;
        return acc;
    }, {});

    const filtered = activeCategory === "all"
        ? allProjects
        : allProjects.filter(p => p.category === activeCategory);

    // Arrow keys move between tabs, as a tablist should.
    const onTabKeyDown = (e, index) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const next = (index + (e.key === "ArrowRight" ? 1 : -1) + CATEGORIES.length) % CATEGORIES.length;
        setActiveCategory(CATEGORIES[next].key);
        document.getElementById(`work-tab-${CATEGORIES[next].key}`)?.focus();
    };

    return (
        <div className='work-page'>
            <Preloader />
            <WorkHero />

            <section className="best-work" data-navbar-theme="light">
                <div className="best-work-head">
                    <h2>Best work</h2>
                    <p>Three projects we'd show you first. Each one opens into the full film and stills.</p>
                </div>
                <BestWorkFrame project={BEST_WORK[0]} large />
                <div className="best-work-pair">
                    <BestWorkFrame project={BEST_WORK[1]} />
                    <BestWorkFrame project={BEST_WORK[2]} />
                </div>
            </section>

            <section className="work-all" data-navbar-theme="light" aria-label="All projects">
                <div className="work-tabs" role="tablist" aria-label="Filter projects">
                    {CATEGORIES.map((cat, i) => (
                        <button
                            key={cat.key}
                            id={`work-tab-${cat.key}`}
                            role="tab"
                            aria-selected={activeCategory === cat.key}
                            aria-controls="work-grid"
                            tabIndex={activeCategory === cat.key ? 0 : -1}
                            className={activeCategory === cat.key ? 'is-active' : ''}
                            onClick={() => setActiveCategory(cat.key)}
                            onKeyDown={(e) => onTabKeyDown(e, i)}
                        >
                            {cat.label}<sup>{counts[cat.key]}</sup>
                        </button>
                    ))}
                </div>

                <div
                    id="work-grid"
                    role="tabpanel"
                    aria-labelledby={`work-tab-${activeCategory}`}
                    className="work-grid"
                    key={activeCategory}
                >
                    {filtered.map((project, i) => (
                        <a
                            key={project.id}
                            href={project.route}
                            className="work-item"
                            style={{ "--i": Math.min(i, 8) }}
                        >
                            <div className="work-item-media">
                                <img src={project.img} alt={project.title} loading="lazy" decoding="async" />
                            </div>
                            <div className="work-item-info">
                                <h3>{project.title}</h3>
                                <span>{CATEGORY_LABEL[project.category]}</span>
                            </div>
                        </a>
                    ))}
                </div>
            </section>

            <Footer dark />
        </div>
    )
}
