// Runs after `npm run build` (postbuild), after portraitstudio-meta.js.
//
// Search engines run JavaScript, but most AI crawlers and link-preview bots
// don't: they only see what's in the HTML file the server sends. So for every
// page and project this writes a copy of build/index.html with that page's own
// title, description and canonical URL already in it. Vercel serves
// build/<path>/index.html for /<path>, and the React app loads as normal.
//
// It also writes:
//   build/sitemap.xml  every public page and project, for search engines
//   build/llms.txt     a plain-text summary of the studio for AI assistants
//
// Page copy lives in src/data/siteSeo.json; projects come from
// src/data/projects.json, so new projects are picked up automatically.

const fs = require('fs');
const path = require('path');
const seo = require('../src/data/siteSeo.json');
const projects = require('../src/data/projects.json');
const portraitStudio = require('../src/data/portraitStudioSeo.json');

const buildDir = path.join(__dirname, '..', 'build');
const baseHtml = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

const pageUrl = (pagePath) => `${seo.siteUrl}${pagePath === '/' ? '/' : pagePath}`;

function withMeta(html, { title, description, url }) {
    const replacements = [
        [/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`],
        [/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${escapeHtml(url)}"/>`],
        [/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(description)}"/>`],
        [/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(title)}"/>`],
        [/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(description)}"/>`],
        [/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${escapeHtml(url)}"/>`],
        [/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeHtml(title)}"/>`],
        [/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeHtml(description)}"/>`],
    ];
    return replacements.reduce((out, [pattern, replacement]) => {
        if (!pattern.test(out)) throw new Error(`seo: could not find ${pattern} in build/index.html`);
        return out.replace(pattern, replacement);
    }, html);
}

function writePage(pagePath, meta) {
    const dir = path.join(buildDir, ...pagePath.split('/').filter(Boolean));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), withMeta(baseHtml, meta));
}

// ── Pages ──
// The home page is build/index.html itself, which already carries its tags.
const pages = seo.pages.map((page) => ({ ...page, url: pageUrl(page.path) }));
pages.filter((page) => page.path !== '/').forEach((page) => writePage(page.path, page));

// ── Projects ──
const projectPages = projects.map((project) => ({
    path: `/projects/${project.id}`,
    url: pageUrl(`/projects/${project.id}`),
    title: `${project.title} | ${seo.siteName}`,
    description: project.description,
    name: project.title,
}));
projectPages.forEach((page) => writePage(page.path, page));

// ── Sitemap ──
// The Portrait Studio has its own copy (portraitstudio-meta.js) but belongs here too.
const sitemapUrls = [...pages.map((p) => p.url), portraitStudio.url, ...projectPages.map((p) => p.url)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), sitemap);

// ── llms.txt (https://llmstxt.org) ──
const llms = `# ${seo.siteName}

> ${seo.summary}

Contact: oliver@kmixc.com · ${pageUrl('/contact')}

## Pages

${pages.map((p) => `- [${p.title.split(' | ')[0]}](${p.url}): ${p.llms}`).join('\n')}
- [The Portrait Studio](${portraitStudio.url}): ${portraitStudio.description}

## Projects

${projectPages.map((p) => `- [${p.name}](${p.url}): ${p.description}`).join('\n')}

## Elsewhere

${seo.socials.map((url) => `- ${url}`).join('\n')}
`;
fs.writeFileSync(path.join(buildDir, 'llms.txt'), llms);

console.log(`seo: wrote ${pages.length - 1} page copies, ${projectPages.length} project copies, sitemap.xml (${sitemapUrls.length} URLs) and llms.txt`);
