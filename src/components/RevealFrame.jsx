import { useEffect, useRef } from 'react';
import '../css/RevealFrame.css';

// A picture in a frame that opens as it scrolls into view, like the
// Featured films on the Work page.
export default function RevealFrame({ src, alt, className = '' }) {
    const ref = useRef(null);

    useEffect(() => {
        const frame = ref.current;
        if (!frame) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                frame.classList.add('is-in');
                observer.disconnect();
            }
        }, { threshold: 0.2 });
        observer.observe(frame);
        return () => observer.disconnect();
    }, []);

    return (
        <figure ref={ref} className={`reveal-frame ${className}`.trim()}>
            <img src={src} alt={alt} loading="lazy" decoding="async" />
        </figure>
    );
}
