import { useEffect, useRef } from 'react';
import '../css/ShowcaseTile.css';

// One tile in a Work-style bento grid (Work.css's .work-grid). A clip plays
// while it's on screen; a still just sits there. `item.size` takes the Work
// grid's is-big / is-wide classes.
export default function ShowcaseTile({ item, index }) {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return undefined;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) video.play().catch(() => { });
            else video.pause();
        }, { threshold: 0.25 });
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    const label = item.label || (item.type === 'video' ? 'Video' : 'Photo');

    return (
        <a href={item.route} className={`work-item showcase-tile ${item.size || ''}`.trim()} style={{ '--i': index }}>
            <div className="work-item-media">
                {item.type === 'video' ? (
                    <video
                        ref={videoRef}
                        src={item.src}
                        poster={item.poster}
                        style={{ transform: item.scale ? `scale(${item.scale})` : undefined }}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                    />
                ) : (
                    <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
                )}
            </div>
            <div className="work-item-info">
                <h3>{item.title}</h3>
                <span>{label}</span>
            </div>
        </a>
    );
}
