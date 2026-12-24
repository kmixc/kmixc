import '../css/Work.css';
import '../css/ServiceSections.css';
import '../css/VisualContent.css';
import Footer from '../components/Footer.jsx';
import VideoHero from '../components/VideoHero.jsx';
import ShowcaseTile from '../components/ShowcaseTile.jsx';

import HeroVideo from '../img/videos/about_website.mp4';
import ShowcaseVideoOne from '../img/videos/cgr_video_2.mp4';
import ShowcaseVideoTwo from '../img/videos/pyc_video.mp4';
import ShowcaseVideoThree from '../img/videos/millworx_video.mp4';
import ShowcaseImageOne from '../assets/img/projects/slammedenuff/slammedenuff9.jpg';
import ShowcaseImageTwo from '../assets/img/projects/hyrox/4.jpg';
import ShowcaseImageFive from '../assets/img/projects/millworx/millworx14.jpg';
import ShowcaseImageSix from '../assets/img/projects/power_yoga_canada/pyc4.jpg';
import ShowcaseImageSeven from '../assets/img/projects/facility_plus/facilityplus11.jpg';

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

export default function VisualContent() {
    return (
        <div className="work-page sp-page visual-page">
            <VideoHero src={HeroVideo} words={['Make people', <span className="vc-stop">stop</span>]}>
                <p className="vc-lede">Cinematic video, sharp stills, and <span className="vc-nowrap">social-first</span> edits built to hold attention from the first frame.</p>
            </VideoHero>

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
    );
}
