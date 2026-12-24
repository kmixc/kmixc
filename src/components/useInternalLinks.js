import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Plain <a href="/..."> links reload the whole site. This sends them through
// the router instead, so every internal link gets the quick page transition.
export function useInternalLinks() {
    const navigate = useNavigate();

    useEffect(() => {
        const onClick = (event) => {
            if (event.defaultPrevented || event.button !== 0) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

            const link = event.target.closest?.('a[href]');
            if (!link || link.hasAttribute('download')) return;
            if (link.target && link.target !== '_self') return;

            const url = new URL(link.href, window.location.href);
            if (url.origin !== window.location.origin) return;
            // Files, and The Portrait Studio, which is its own site, load normally.
            if (/\.\w+$/.test(url.pathname) || url.pathname.startsWith('/portraitstudio')) return;
            // Jumps within the page are the browser's job.
            if (url.pathname === window.location.pathname && url.hash) return;

            event.preventDefault();
            navigate(url.pathname + url.search + url.hash);
        };

        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, [navigate]);
}
