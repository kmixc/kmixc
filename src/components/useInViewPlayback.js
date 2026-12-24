import { useEffect, useRef } from 'react';

// Plays a muted clip while it's on screen and pauses it when it leaves. With
// reduced motion on, it never starts and the poster stays up.
export function useInViewPlayback() {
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

    return videoRef;
}
