import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import '../css/Work.css'

import { allProjects, inCategory, categoryLabel } from '../data/workProjects';

//EXTRA HERO STILLS (newest projects get more screen time in the drifting rows)
import HeroPns1 from '../img/work_thumbs/hero/pns-1.webp'
import HeroPns7 from '../img/work_thumbs/hero/pns-7.webp'
import HeroPns15 from '../img/work_thumbs/hero/pns-15.webp'
import HeroGh4 from '../img/work_thumbs/hero/gh-4.webp'
import HeroGh9 from '../img/work_thumbs/hero/gh-9.webp'
import HeroGh13 from '../img/work_thumbs/hero/gh-13.webp'
import HeroHy6 from '../img/work_thumbs/hero/hy-6.webp'
import HeroHy9 from '../img/work_thumbs/hero/hy-9.webp'
import HeroL5a from '../img/work_thumbs/hero/l5-1.webp'
import HeroL5b from '../img/work_thumbs/hero/l5-8.webp'
import HeroL5c from '../img/work_thumbs/hero/l5-11.webp'

//FULL-SIZE POSTERS + CLIPS (best work)
import PasNormalPoster from '../assets/img/projects/pas_normal_studios/4.jpg'
import MillworxPoster from '../img/client_imgs/Millworx-1.jpg'
import YogaPoster from '../img/client_imgs/Yoga.jpg'
import PasNormalVideo from '../img/videos/pasnormal_video.mp4'
import MillworxVideo from '../img/videos/millworx_video.mp4'
import YogaVideo from '../img/videos/pyc_video.mp4'
import FpVideo from '../img/videos/fp_video.mp4'
import LzVideo from '../img/videos/lzworldtour_video.mp4'
import CgrVideo from '../img/videos/cgr_video_2.mp4'
import NboVideo from '../img/videos/nbo_video.mp4'
import FinkleVideo from '../img/videos/finkle_video.mp4'
import GatVideo from '../img/videos/gat_video.mp4'
import RwbVideo from '../img/videos/rwb_video.mp4'
import GrindhouseVideo from '../img/videos/grindhouse_video.mp4'
import HyroxVideo from '../img/videos/hyrox_video.mp4'
import L5Video from '../img/videos/l5_video.mp4'
import GolfVideo from '../img/videos/golf_video.mp4'
import RunningVideo from '../img/videos/running_video.mp4'
import HiteckVideo from '../img/videos/hiteck_video.mp4'
import IrangeVideo from '../img/videos/irange_video.mp4'
import CopernicusVideo from '../img/videos/copernicus_video.mp4'
import DanielleNickVideo from '../img/videos/danielle_nick_video.mp4'
import BrickroomVideo from '../img/videos/brickroom_video.mp4'
import StarcommVideo from '../img/videos/starcomm_video.mp4'
import ShipZachVideo from '../img/videos/shipzach_video.mp4'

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
    { key: "social", label: "Social" },
];

// Bento rhythm: a big tile and a wide tile, then four small, then flipped.
// The grid packs densely, so every block of eight fills four rows cleanly.
// Clips that play on hover, as on the Projects page. Some are scaled up
// slightly to crop the letterboxing baked into the export.
const HOVER_VIDEOS = {
    "/projects/pas-normal-studios": { src: PasNormalVideo },
    "/projects/facility-plus": { src: FpVideo },
    "/projects/national-bank-open": { src: NboVideo },
    "/projects/custom-glass-railings": { src: CgrVideo },
    "/projects/millworx": { src: MillworxVideo },
    "/projects/lz-world-tour": { src: LzVideo },
    "/projects/power-yoga-canada": { src: YogaVideo },
    "/projects/finkle-street-tap-&-grill": { src: FinkleVideo, scale: 1.1 },
    "/projects/slammedenuff-sevierville-2024": { src: GatVideo, scale: 1.1 },
    "/projects/rwb-kansha": { src: RwbVideo, scale: 1.25 },
    "/projects/grindhouse": { src: GrindhouseVideo },
    "/projects/hyrox-toronto": { src: HyroxVideo },
    "/projects/l5-health": { src: L5Video },
    "/projects/golf-spec": { src: GolfVideo },
    "/projects/last-lap": { src: RunningVideo },
    "/projects/hiteck-medical": { src: HiteckVideo },
    "/projects/irange": { src: IrangeVideo },
    "/projects/copernicus-lodge": { src: CopernicusVideo },
    "/projects/danielle-&-nick": { src: DanielleNickVideo },
    "/projects/brickroom": { src: BrickroomVideo },
    "/projects/starcomm": { src: StarcommVideo },
    "/projects/ship-&-zach": { src: ShipZachVideo, position: "center 18%" },
};

const playHoverVideo = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (video) video._play = video.play().catch(() => { });
};

const stopHoverVideo = (e) => {
    const video = e.currentTarget.querySelector('video');
    if (!video) return;
    Promise.resolve(video._play).then(() => {
        video.pause();
        video.currentTime = 0;
    });
};

const BENTO = ['is-big', 'is-wide', '', '', '', '', 'is-big', 'is-wide'];

const BENTO_CELLS = { 'is-big': 4, 'is-wide': 2, '': 1 };

// How many columns the closing card spans so the last row ends flush,
// on the 4-column desktop grid and the 2-column phone grid.
const ctaSpans = (count) => {
    let cells = 0;
    for (let i = 0; i < count; i++) cells += BENTO_CELLS[BENTO[i % BENTO.length]];
    const desktop = cells % 4 === 0 ? 4 : 4 - (cells % 4);
    const phone = cells % 2 === 0 ? 2 : 1;
    return { "--cta-span": desktop, "--cta-span-sm": phone };
};


// Best work: one large frame, then two side by side. Swap entries here to change the picks.
const BEST_WORK = [
    { title: "Pas Normal Studios", category: "commercial", route: "/projects/pas-normal-studios", poster: PasNormalPoster, video: PasNormalVideo },
    { title: "Millworx", category: "construction", route: "/projects/millworx", poster: MillworxPoster, video: MillworxVideo },
    { title: "Power Yoga Canada", category: "commercial", route: "/projects/power-yoga-canada", poster: YogaPoster, video: YogaVideo },
];

// Newest projects: their covers plus three extra stills each, spread evenly through the rows.
const FEATURED_ROUTES = [
    "/projects/pas-normal-studios",
    "/projects/grindhouse",
    "/projects/hyrox-toronto",
    "/projects/l5-health",
];
const HERO_EXTRAS = [
    { id: "pns-1", img: HeroPns1, route: "/projects/pas-normal-studios" },
    { id: "gh-4", img: HeroGh4, route: "/projects/grindhouse" },
    { id: "hy-9", img: HeroHy9, route: "/projects/hyrox-toronto" },
    { id: "l5-1", img: HeroL5a, route: "/projects/l5-health" },
    { id: "pns-7", img: HeroPns7, route: "/projects/pas-normal-studios" },
    { id: "gh-9", img: HeroGh9, route: "/projects/grindhouse" },
    { id: "l5-11", img: HeroL5c, route: "/projects/l5-health" },
    { id: "pns-15", img: HeroPns15, route: "/projects/pas-normal-studios" },
    { id: "gh-13", img: HeroGh13, route: "/projects/grindhouse" },
    { id: "hy-6", img: HeroHy6, route: "/projects/hyrox-toronto" },
    { id: "l5-8", img: HeroL5b, route: "/projects/l5-health" },
];

function buildHeroTiles() {
    const featured = [
        ...allProjects.filter(p => FEATURED_ROUTES.includes(p.route)),
        ...HERO_EXTRAS,
    ];
    const rest = allProjects.filter(p => !FEATURED_ROUTES.includes(p.route));
    // The first two tiles of every row (six in all) are featured, so the first
    // screen leads with the newest work. The rest of the featured tiles are then
    // spread evenly among the older projects.
    const LEAD = 6;
    const tiles = featured.slice(0, LEAD);
    const remaining = featured.slice(LEAD);
    const total = remaining.length + rest.length;
    let f = 0, r = 0;
    for (let i = 0; i < total; i++) {
        const wantFeatured = Math.floor((i * remaining.length) / total) >= f;
        if ((wantFeatured && f < remaining.length) || r >= rest.length) tiles.push(remaining[f++]);
        else tiles.push(rest[r++]);
    }
    return tiles;
}
const HERO_TILES = buildHeroTiles();

// Hero rows: every project, split across three rows that drift in alternating directions.
const HERO_ROWS = [
    { speed: -22, items: HERO_TILES.filter((_, i) => i % 3 === 0) },
    { speed: 16, items: HERO_TILES.filter((_, i) => i % 3 === 1) },
    { speed: -28, items: HERO_TILES.filter((_, i) => i % 3 === 2) },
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
            // Rows moving right start one copy in, so every row opens on its first tiles.
            x: HERO_ROWS[i].speed > 0 ? -row.scrollWidth / 2 : 0,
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
                                <div
                                    key={`${copy}-${p.id}`}
                                    className="work-hero-tile"
                                    style={{ aspectRatio: TILE_RATIOS[(i + ri * 2) % TILE_RATIOS.length] }}
                                >
                                    <img src={p.img} alt="" decoding="async" draggable="false" />
                                </div>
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
                <span>{categoryLabel(project)}</span>
            </div>
        </a>
    );
}

const VIEW_KEY = "work-view";

function readView() {
    try {
        return localStorage.getItem(VIEW_KEY) === "list" ? "list" : "grid";
    } catch {
        return "grid";
    }
}

// List view: one row per project. On a mouse, a preview of the hovered
// project (its clip where there is one) follows the cursor.
function WorkList({ projects }) {
    const previewRef = useRef(null);
    const moveRef = useRef(null);
    const [shown, setShown] = useState(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = previewRef.current;
        if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const duration = prefersReducedMotion() ? 0 : 0.6;
        gsap.set(el, { xPercent: -50, yPercent: -50 });
        const xTo = gsap.quickTo(el, "x", { duration, ease: "power3" });
        const yTo = gsap.quickTo(el, "y", { duration, ease: "power3" });
        moveRef.current = (e, jump) => {
            if (jump) gsap.set(el, { x: e.clientX, y: e.clientY });
            xTo(e.clientX);
            yTo(e.clientY);
        };
        return () => { moveRef.current = null; };
    }, []);

    const clip = shown && HOVER_VIDEOS[shown.route];

    return (
        <>
            <ol
                className="work-list"
                onMouseEnter={(e) => moveRef.current?.(e, true)}
                onMouseMove={(e) => moveRef.current?.(e)}
                onMouseLeave={() => setVisible(false)}
            >
                {projects.map((project, i) => (
                    <li key={project.id} style={{ "--i": Math.min(i, 12) }}>
                        <a
                            href={project.route}
                            className="work-row"
                            onMouseEnter={() => { setShown(project); setVisible(true); }}
                            onFocus={() => setShown(project)}
                        >
                            <span className="work-row-thumb" aria-hidden="true">
                                <img src={project.img} alt="" loading="lazy" decoding="async" />
                            </span>
                            <span className="work-row-num">{String(i + 1).padStart(2, "0")}</span>
                            <h3 className="work-row-title">{project.title}</h3>
                            <span className="work-row-cat">{categoryLabel(project)}</span>
                            <span className="work-row-arrow" aria-hidden="true">→</span>
                        </a>
                    </li>
                ))}
                <li style={{ "--i": Math.min(projects.length, 12) }}>
                    <a href="/contact" className="work-row work-row-cta">
                        <span className="work-row-thumb work-row-thumb--cta" aria-hidden="true">+</span>
                        <span className="work-row-num">+</span>
                        <span className="work-row-title">Your project next</span>
                        <span className="work-row-cat">Get in touch</span>
                        <span className="work-row-arrow" aria-hidden="true">→</span>
                    </a>
                </li>
            </ol>
            <div ref={previewRef} className={`work-list-preview${visible ? " is-visible" : ""}`} aria-hidden="true">
                {shown && (
                    <>
                        <img src={shown.img} alt="" decoding="async" />
                        {clip && (
                            <video
                                key={shown.route}
                                src={clip.src}
                                style={{ "--scale": clip.scale || 1, objectPosition: clip.position }}
                                muted
                                loop
                                playsInline
                                autoPlay
                            />
                        )}
                    </>
                )}
            </div>
        </>
    );
}

const GridIcon = () => (
    <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="1" y="1" width="6" height="6" rx="1" />
        <rect x="9" y="1" width="6" height="6" rx="1" />
        <rect x="1" y="9" width="6" height="6" rx="1" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
    </svg>
);

const ListIcon = () => (
    <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="1" y="2" width="14" height="1.6" rx="0.8" />
        <rect x="1" y="7.2" width="14" height="1.6" rx="0.8" />
        <rect x="1" y="12.4" width="14" height="1.6" rx="0.8" />
    </svg>
);

export default function Work() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [view, setView] = useState(readView);

    const changeView = (next) => {
        setView(next);
        try { localStorage.setItem(VIEW_KEY, next); } catch { }
    };

    const counts = CATEGORIES.reduce((acc, cat) => {
        acc[cat.key] = cat.key === "all"
            ? allProjects.length
            : allProjects.filter(p => inCategory(p, cat.key)).length;
        return acc;
    }, {});

    const filtered = activeCategory === "all"
        ? allProjects
        : allProjects.filter(p => inCategory(p, activeCategory));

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
                    <h2>Featured</h2>
                    <p>Three projects we'd show you first. Each one opens into the full film and stills.</p>
                </div>
                <BestWorkFrame project={BEST_WORK[0]} large />
                <div className="best-work-pair">
                    <BestWorkFrame project={BEST_WORK[1]} />
                    <BestWorkFrame project={BEST_WORK[2]} />
                </div>
            </section>

            <section className="work-all" data-navbar-theme="light" aria-label="All projects">
                <div className="work-controls">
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
                <div className="work-view" role="group" aria-label="Layout">
                    <button
                        type="button"
                        aria-label="Grid view"
                        aria-pressed={view === "grid"}
                        className={view === "grid" ? "is-active" : ""}
                        onClick={() => changeView("grid")}
                    >
                        <GridIcon />
                    </button>
                    <button
                        type="button"
                        aria-label="List view"
                        aria-pressed={view === "list"}
                        className={view === "list" ? "is-active" : ""}
                        onClick={() => changeView("list")}
                    >
                        <ListIcon />
                    </button>
                </div>
                </div>

                {view === "list" ? (
                <div
                    id="work-grid"
                    role="tabpanel"
                    aria-labelledby={`work-tab-${activeCategory}`}
                    className="work-list-wrap"
                    key={`list-${activeCategory}`}
                >
                    <WorkList projects={filtered} />
                </div>
                ) : (
                <div
                    id="work-grid"
                    role="tabpanel"
                    aria-labelledby={`work-tab-${activeCategory}`}
                    className="work-grid"
                    key={`grid-${activeCategory}`}
                >
                    {filtered.map((project, i) => (
                        <a
                            key={project.id}
                            href={project.route}
                            className={`work-item ${BENTO[i % BENTO.length]}`.trim()}
                            onMouseEnter={playHoverVideo}
                            onMouseLeave={stopHoverVideo}
                            style={{ "--i": Math.min(i, 8) }}
                        >
                            <div className="work-item-media">
                                <img src={project.img} alt={project.title} loading="lazy" decoding="async" />
                                {HOVER_VIDEOS[project.route] && (
                                    <video
                                        className="work-item-video"
                                        src={HOVER_VIDEOS[project.route].src}
                                        style={{ "--scale": HOVER_VIDEOS[project.route].scale || 1, objectPosition: HOVER_VIDEOS[project.route].position }}
                                        muted
                                        loop
                                        playsInline
                                        preload="none"
                                        aria-hidden="true"
                                    />
                                )}
                            </div>
                            <div className="work-item-info">
                                <h3>{project.title}</h3>
                                <span>{categoryLabel(project)}</span>
                            </div>
                        </a>
                    ))}
                    <a href="/contact" className="work-item work-item-cta" style={{ "--i": Math.min(filtered.length, 8), ...ctaSpans(filtered.length) }}>
                        <span className="work-cta-kicker">Your project next</span>
                        <span className="work-cta-title">Let's make<br />something.</span>
                        <span className="work-cta-link">Get in touch <span aria-hidden="true">→</span></span>
                    </a>
                </div>
                )}
            </section>

            <Footer dark />
        </div>
    )
}
