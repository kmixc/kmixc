import { useEffect, useRef, useState } from 'react';
import '../css/Work.css';
import '../css/ServiceSections.css';
import '../css/VisualContent.css';
import Preloader from '../components/Preloader.jsx';
import Footer from '../components/Footer.jsx';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HeroVideo from '../img/videos/about_website.mp4';
import ShowcaseVideoOne from '../img/videos/cgr_video_2.mp4';
import ShowcaseVideoTwo from '../img/videos/pyc_video.mp4';
import ShowcaseVideoThree from '../img/videos/millworx_video.mp4';
import ShowcaseImageOne from '../assets/img/projects/slammedenuff/slammedenuff9.jpg';
import ShowcaseImageTwo from '../assets/img/projects/hyrox/4.jpg';
import ShowcaseImageFive from '../assets/img/projects/millworx/millworx14.jpg';
import ShowcaseImageSix from '../assets/img/projects/power_yoga_canada/pyc4.jpg';
import ShowcaseImageSeven from '../assets/img/projects/facility_plus/facilityplus11.jpg';

gsap.registerPlugin(ScrollTrigger);

// The showcase: real work in the Work page's bento rhythm (a big tile and a
// wide tile, four small, then flipped). Clips play while they're on screen.
const SHOWCASE = [
    { type: 'video', src: ShowcaseVideoOne, title: 'Custom Glass Railings', route: '/projects/custom-glass-railings', size: 'is-big' },
    { type: 'image', src: ShowcaseImageOne, title: 'Slammedenuff', route: '/projects/slammedenuff-sevierville-2024', size: 'is-wide' },
    { type: 'image', src: ShowcaseImageTwo, title: 'HYROX Toronto', route: '/projects/hyrox-toronto' },
    { type: 'image', src: ShowcaseImageSix, title: 'Power Yoga Canada', route: '/projects/power-yoga-canada' },
    { type: 'image', src: ShowcaseImageSeven, title: 'Facility Plus', route: '/projects/facility-plus' },
    { type: 'image', src: ShowcaseImageFive, title: 'Millworx', route: '/projects/millworx' },
    { type: 'video', src: ShowcaseVideoThree, title: 'Millworx', route: '/projects/millworx', size: 'is-big' },
    { type: 'video', src: ShowcaseVideoTwo, title: 'Power Yoga Canada', route: '/projects/power-yoga-canada', size: 'is-wide' },
];

const SERVICES = [
    {
        title: 'Video',
        items: ['Brand films', 'Short-form vertical edits', 'Rollers and driving sequences', 'Interviews and features', 'Event coverage'],
    },
    {
        title: 'Photography',
        items: ['Editorial stills', 'Owner and portrait sessions', 'Inventory and dealership work', 'Composite and detail shots', 'Print and digital delivery'],
    },
    {
        title: 'Social & digital',
        items: ['Instagram and TikTok reels', 'Story and carousel assets', 'Thumbnail and cover design', 'Platform-optimized formats', 'Campaign rollout packages'],
    },
];

const STEPS = [
    {
        title: 'Creative direction',
        text: 'We learn your brand, your goals and the story you need told, then build the shot list around it.',
    },
    {
        title: 'Production day',
        text: 'On location with a full crew: cameras, lighting and creative direction, built to capture what matters.',
    },
    {
        title: 'Final delivery',
        text: 'Edited, colour-graded and exported in every format you need, ready to post on every platform.',
    },
];

function renderSplitWord(text, className = '') {
    return (
        <span className={`vc-hero__word ${className}`.trim()} aria-hidden="true">
            <span className="vc-hero__word-inner">
                {Array.from(text).map((char, index) => (
                    <span className="vc-hero__char" key={`${text}-${index}`}>
                        {char === ' ' ? '\u00A0' : char}
                    </span>
                ))}
            </span>
        </span>
    );
}

function ShowcaseTile({ item, index }) {
    const videoRef = useRef(null);

    // Clips play only while they're on screen.
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) video.play().catch(() => { });
            else video.pause();
        }, { threshold: 0.25 });
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <a href={item.route} className={`work-item ${item.size || ''}`.trim()} style={{ '--i': index }}>
            <div className="work-item-media">
                {item.type === 'video' ? (
                    <video ref={videoRef} src={item.src} muted loop playsInline preload="metadata" aria-hidden="true" />
                ) : (
                    <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
                )}
            </div>
            <div className="work-item-info">
                <h3>{item.title}</h3>
                <span>{item.type === 'video' ? 'Video' : 'Photo'}</span>
            </div>
        </a>
    );
}

export default function VisualContent() {
    const pageRef = useRef(null);
    const [videoLoaded, setVideoLoaded] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const heroChars = gsap.utils.toArray('.vc-hero__char');
            const heroEyebrows = gsap.utils.toArray('.vc-hero__eyebrow');
            const heroLead = document.querySelector('.vc-hero__lede');

            if (heroChars.length) {
                gsap.set(heroChars, { yPercent: 110, opacity: 1 });
                gsap.set(heroEyebrows, { y: 18, opacity: 0 });
                gsap.set(heroLead, { y: 28, opacity: 0 });

                gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 2.15 })
                    .to(heroChars, {
                        yPercent: 0,
                        duration: 0.92,
                        stagger: 0.01,
                    })
                    .to(heroEyebrows, {
                        y: 0,
                        opacity: 1,
                        duration: 0.45,
                        stagger: 0.06,
                    }, 0.16)
                    .to(heroLead, {
                        y: 0,
                        opacity: 1,
                        duration: 0.65,
                    }, 0.35);
            }
        }, pageRef);

        return () => {
            ctx.revert();
        };
    }, []);

    return (
        <div className="visual-page" ref={pageRef}>
            <Preloader />

            <section className="vc-hero" data-navbar-theme="light">
                <div className="vc-hero__media-wrap">
                    <div className={`vc-hero__video-mask ${videoLoaded ? 'is-loaded' : ''}`}>
                        <video
                            className="vc-hero__video"
                            autoPlay
                            muted
                            loop
                            playsInline
                            onLoadedData={() => setVideoLoaded(true)}
                        >
                            <source src={HeroVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                    <div className="vc-hero__overlay" aria-hidden="true"></div>
                    <div className="vc-hero__grid" aria-hidden="true"></div>
                </div>

                <div className="vc-hero__content">
                    <span className="vc-hero__eyebrow vc-hero__eyebrow--left">Premium Content</span>
                    <span className="vc-hero__eyebrow vc-hero__eyebrow--right">Photo + Video</span>

                    <h1 className="vc-hero__art" aria-label="Visual content that makes people stop and listen">
                        <span className="vc-hero__line vc-hero__line--center vc-hero__line--tight vc-hero__line--lead">
                            {renderSplitWord('VISUAL')}
                            {renderSplitWord('CONTENT')}
                        </span>
                        <span className="vc-hero__line vc-hero__line--center vc-hero__line--serif">
                            {renderSplitWord('that', 'vc-hero__word--serif')}
                            {renderSplitWord('makes', 'vc-hero__word--serif')}
                        </span>
                        <span className="vc-hero__line vc-hero__line--center vc-hero__line--tight vc-hero__line--impact">
                            {renderSplitWord('PEOPLE')}
                            {renderSplitWord('STOP', 'vc-hero__word--accent')}
                        </span>
                        <span className="vc-hero__line vc-hero__line--center vc-hero__line--serif vc-hero__line--serif-tail">
                            {renderSplitWord('and', 'vc-hero__word--serif vc-hero__word--serif-small')}
                            {renderSplitWord('listen.', 'vc-hero__word--serif vc-hero__word--serif-large')}
                        </span>
                    </h1>

                    <p className="vc-hero__lede">
                        Cinematic video, sharp stills, and social-first edits built to hold attention from the first frame.
                    </p>
                </div>
            </section>

            <div className="work-page sp-page vc-body">
                <section className="vc-showcase" data-navbar-theme="light">
                    <div className="best-work-head">
                        <h2>Photo and video, made together</h2>
                        <p>From company showcases and dealership content to owner features, interviews and brand storytelling. We shoot both at once, so the rollout feels connected across websites, reels, campaigns and launch assets.</p>
                    </div>
                    <div className="work-grid vc-grid">
                        {SHOWCASE.map((item, i) => (
                            <ShowcaseTile key={`${item.title}-${i}`} item={item} index={i} />
                        ))}
                    </div>
                </section>

                <section className="sp-section" data-navbar-theme="light" aria-labelledby="vc-services-title">
                    <div className="best-work-head">
                        <h2 id="vc-services-title">What we make</h2>
                        <p>Every package comes in three formats: video, photography and social.</p>
                    </div>
                    <ul className="sp-rows">
                        {SERVICES.map((service) => (
                            <li key={service.title} className="sp-row">
                                <h3>{service.title}</h3>
                                <ul>
                                    {service.items.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="sp-section" data-navbar-theme="light" aria-labelledby="vc-steps-title">
                    <div className="best-work-head">
                        <h2 id="vc-steps-title">How it works</h2>
                    </div>
                    <ol className="sp-cols">
                        {STEPS.map((step, i) => (
                            <li key={step.title} className="sp-col">
                                <span className="sp-col-num">{String(i + 1).padStart(2, '0')}</span>
                                <h3>{step.title}</h3>
                                <p>{step.text}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="sp-section sp-record" data-navbar-theme="light">
                    <p>
                        <strong>50+</strong> brands, <strong>200+</strong> projects and <strong>5M+</strong> views so far.
                    </p>
                </section>

                <section className="sp-section" data-navbar-theme="light">
                    <a href="/contact" className="sp-cta">
                        <h2>Ready to make content that converts?</h2>
                        <p>Tell us about your brand and we'll put together a package built around your goals.</p>
                        <span className="sp-cta-link">Start a project <span aria-hidden="true">→</span></span>
                    </a>
                </section>

                <Footer dark />
            </div>
        </div>
    );
}
