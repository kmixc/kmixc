import { useEffect, useRef } from "react";

import { allProjects } from '../data/workProjects';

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

// A beat after the page is revealed (PageTransition.jsx) before the title rises.
const INTRO_DELAY = 0.2;

export function prefersReducedMotion() {
    return typeof window !== "undefined"
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function WorkHero({ words = ["Selected", "Work"] }) {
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
                <span className="work-hero-word"><span>{words[0]}</span></span>
                <span className="work-hero-line" aria-hidden="true" />
                <span className="work-hero-word"><span>{words[1]}</span></span>
            </h1>
        </section>
    );
}
