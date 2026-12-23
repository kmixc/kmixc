import { useEffect } from 'react';
import seo from '../data/siteSeo.json';

// Keeps the document head in step with the page while someone browses the
// app. Crawlers that don't run JavaScript get the same tags from the static
// copies that scripts/seo.js writes at build time, from the same data.

function setMetaTag(attribute, key, content) {
    let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
    const created = !element;

    if (created) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
    }

    const previous = element.getAttribute('content');
    element.setAttribute('content', content);

    return () => {
        if (created) element.remove();
        else element.setAttribute('content', previous);
    };
}

// Sets the title, description, canonical URL and share tags for a page.
// With `noindex`, asks search engines to leave the page out of results.
export function usePageMeta({ title, description, path, noindex = false }) {
    useEffect(() => {
        if (!title) return undefined;

        const url = `${seo.siteUrl}${path === '/' ? '/' : path}`;
        const previousTitle = document.title;
        document.title = title;

        const canonical = document.head.querySelector('link[rel="canonical"]');
        const previousCanonical = canonical?.getAttribute('href');
        canonical?.setAttribute('href', url);

        const restore = [
            setMetaTag('name', 'description', description),
            setMetaTag('property', 'og:title', title),
            setMetaTag('property', 'og:description', description),
            setMetaTag('property', 'og:url', url),
            setMetaTag('name', 'twitter:title', title),
            setMetaTag('name', 'twitter:description', description),
        ];
        if (noindex) restore.push(setMetaTag('name', 'robots', 'noindex'));

        return () => {
            document.title = previousTitle;
            canonical?.setAttribute('href', previousCanonical);
            restore.forEach((undo) => undo());
        };
    }, [title, description, path, noindex]);
}

const PAGES = Object.fromEntries(seo.pages.map((page) => [page.path, page]));

// For the fixed pages listed in src/data/siteSeo.json. Project pages and the
// 404 set their own tags, so any other path is left alone here.
export function useRouteMeta(pathname) {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const page = PAGES[path];
    const hidden = seo.noindex.includes(path);
    usePageMeta({
        title: page?.title || (hidden ? `${seo.siteName}` : undefined),
        description: page?.description || seo.summary,
        path,
        noindex: hidden,
    });
}

export const SITE_NAME = seo.siteName;
