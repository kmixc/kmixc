import { useState } from 'react';
import '../css/VideoHero.css';

// A beat after the page is revealed (PageTransition.jsx) before the title rises.
const INTRO_DELAY = 0.2;

// A full-screen video with the Work page's split title rising in at the
// bottom (the title styles come from Work.css). Anything passed as children
// sits in the top corner, e.g. a short line and a link. `framed` insets the
// video in a rounded frame with the page showing around it.
export default function VideoHero({ src, words, children, framed = false, className = '' }) {
    const [loaded, setLoaded] = useState(false);

    return (
        <section
            className={`video-hero${framed ? ' is-framed' : ''} ${className}`.trim()}
            data-navbar-theme="light"
            style={{ '--intro-delay': `${INTRO_DELAY}s` }}
        >
            <div className="video-hero-frame">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-hidden="true"
                    className={`video-hero-video${loaded ? ' is-loaded' : ''}`}
                    onLoadedData={() => setLoaded(true)}
                >
                    <source src={src} type="video/mp4" />
                </video>
                <div className="work-hero-shade" />
                {children && <div className="video-hero-corner">{children}</div>}
                <h1 className="work-hero-title">
                    <span className="work-hero-word"><span>{words[0]}</span></span>
                    <span className="work-hero-line" aria-hidden="true" />
                    <span className="work-hero-word"><span>{words[1]}</span></span>
                </h1>
            </div>
        </section>
    );
}
