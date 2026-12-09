// Nuqta static site generator. No framework: `node src/build.mjs` writes the site into ./docs
import { mkdirSync, writeFileSync, readFileSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config, strings } from './config.mjs';
import { art } from './art.mjs';
import { articles } from '../content/articles.mjs';
import { pages } from '../content/pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');
const LANGS = ['en', 'ar'];
const { SITE_URL, BASE } = config;
const abs = (p = '') => SITE_URL + BASE + p;
const rel = (p = '') => BASE + p;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const write = (p, s) => { const f = join(OUT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s = '') => s.replace(/<[^>]+>/g, '');
const fmtDate = (d, lang) => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-u-nu-latn' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d + 'T12:00:00Z'));

// Assets with content hashes for cache busting
const assetHash = {};
for (const f of ['style.css', 'app.js']) {
  const src = readFileSync(join(ROOT, 'assets', f));
  assetHash[f] = createHash('sha1').update(src).digest('hex').slice(0, 8);
  write('assets/' + f, src);
}
for (const f of ['favicon.svg', 'logo.svg']) copyFileSync(join(ROOT, 'assets', f), join(OUT, f));

const sorted = [...articles].sort((a, b) => (b.updated + b.date).localeCompare(a.updated + a.date));

// ---------- layout ----------
function head({ lang, title, desc, path, altPath, ogImage, type = 'website', jsonld = [] }) {
  const t = strings[lang];
  const full = title === config.name || title === config.nameAr ? title : `${title} | ${lang === 'ar' ? config.nameAr : config.name}`;
  const alt = altPath ? LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(l === lang ? path : altPath)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${abs(lang === 'en' ? path : altPath)}">` : '';
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${abs(path)}">${alt}
<meta name="theme-color" content="#F6F3EE" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E0E10" media="(prefers-color-scheme: dark)">
<meta property="og:site_name" content="${config.name}">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(path)}">
<meta property="og:image" content="${ogImage || abs('og/default.png')}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === 'ar' ? 'ar_AR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="robots" content="max-image-preview:large">
${config.GSC_VERIFICATION ? `<meta name="google-site-verification" content="${config.GSC_VERIFICATION}">` : ''}
<link rel="icon" href="${rel('favicon.svg')}" type="image/svg+xml">
<link rel="manifest" href="${rel('manifest.webmanifest')}">
<link rel="alternate" type="application/rss+xml" title="${config.name} (${lang})" href="${rel(lang + '/feed.xml')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="${rel('assets/style.css')}?v=${assetHash['style.css']}">
<script>try{var m=localStorage.getItem('theme');if(m)document.documentElement.dataset.theme=m}catch(e){}</script>
${config.ADSENSE_CLIENT ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${config.ADSENSE_CLIENT}" crossorigin="anonymous"></script>` : ''}
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>`;
}

function header(lang, altHref) {
  const t = strings[lang];
  const topics = Object.entries(t.topics).filter(([k]) => articles.some((a) => a.topic === k));
  return `<body class="lang-${lang}">
<a class="skip" href="#main">${lang === 'ar' ? 'انتقل إلى المحتوى' : 'Skip to content'}</a>
<div class="progress" aria-hidden="true"><span></span></div>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="${rel(lang + '/')}" aria-label="${config.name}">
      <span class="brand-dot"></span><span class="brand-word">${lang === 'ar' ? config.nameAr : config.name}</span>
    </a>
    <nav class="topnav" aria-label="Topics">
      ${topics.map(([k, v]) => `<a href="${rel(`${lang}/topic/${k}/`)}" class="t-${k}">${v}</a>`).join('')}
    </nav>
    <div class="tools">
      <a class="lang-switch" href="${altHref}" hreflang="${lang === 'ar' ? 'en' : 'ar'}" lang="${lang === 'ar' ? 'en' : 'ar'}">${t.otherLang}</a>
      <button class="theme-btn" type="button" aria-label="${t.themeToggle}" title="${t.themeToggle}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path class="sun" d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="moon" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor"/></svg></button>
    </div>
  </div>
</header>
<main id="main">`;
}

function footer(lang) {
  const t = strings[lang];
  return `</main>
<footer class="site-footer">
  <div class="wrap foot">
    <div>
      <a class="brand" href="${rel(lang + '/')}"><span class="brand-dot"></span><span class="brand-word">${lang === 'ar' ? config.nameAr : config.name}</span></a>
      <p class="muted">${t.footerNote}</p>
    </div>
    <nav class="foot-links">
      <a href="${rel(lang + '/about/')}">${t.about}</a>
      <a href="${rel(lang + '/standards/')}">${t.standards}</a>
      <a href="${rel(lang + '/privacy/')}">${t.privacy}</a>
      <a href="${rel(lang + '/contact/')}">${t.contact}</a>
      <a href="${rel(lang + '/feed.xml')}">RSS</a>
    </nav>
  </div>
  <div class="wrap fine muted">© 2026 ${config.name}</div>
</footer>
<script src="${rel('assets/app.js')}?v=${assetHash['app.js']}" defer></script>
</body></html>`;
}

const adSlot = (lang) => config.ADSENSE_CLIENT && config.AD_SLOT_INARTICLE
  ? `<div class="ad-slot"><span class="ad-label">${strings[lang].ad}</span><ins class="adsbygoogle" style="display:block;text-align:center" data-ad-layout="in-article" data-ad-format="fluid" data-ad-client="${config.ADSENSE_CLIENT}" data-ad-slot="${config.AD_SLOT_INARTICLE}"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></div>`
  : '';

function card(a, lang, size = '') {
  const L = a[lang], t = strings[lang];
  return `<article class="card ${size} reveal">
  <a href="${rel(`${lang}/${a.slug}/`)}" class="card-link">
    <div class="card-art">${art(a.art, '')}</div>
    <div class="card-body">
      <span class="chip t-${a.topic}">${t.topics[a.topic]}</span>
      <h3>${L.title}</h3>
      ${size === 'lead' ? `<p class="dek">${L.dek}</p>` : ''}
      <p class="meta">${fmtDate(a.updated, lang)} · ${t.readMins(a.readMins)}</p>
    </div>
  </a>
</article>`;
}

const orgLd = { '@type': 'Organization', name: config.name, url: abs(), logo: { '@type': 'ImageObject', url: abs('og/logo.png'), width: 512, height: 512 } };

// ---------- pages ----------
const sitemap = [];
const og = [];

for (const lang of LANGS) {
  const t = strings[lang];
  const other = lang === 'en' ? 'ar' : 'en';
  const list = sorted.filter((a) => a[lang]);

  // Home
  const [lead, ...rest] = list;
  write(`${lang}/index.html`, head({
    lang, title: lang === 'ar' ? config.nameAr : config.name, desc: t.taglineLong, path: `${lang}/`, altPath: `${other}/`,
    jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: config.name, url: abs(`${lang}/`), inLanguage: lang, publisher: orgLd }],
  }) + header(lang, rel(`${other}/`)) + `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><span class="live"></span>${t.nowExplaining}</p>
      <h1 class="display">${t.tagline.replace(/\.$/, '')}<span class="dot">.</span></h1>
      <p class="lede">${t.taglineLong}</p>
      <div class="ticker" aria-hidden="true"><div class="ticker-track">${[...list, ...list].map((a) => `<span><i class="t-${a.topic}"></i>${a[lang].title}</span>`).join('')}</div></div>
    </div>
    <div class="hero-art">${art('radar', '')}</div>
  </div>
</section>
<section class="wrap lead-grid">
  <h2 class="section-title">${t.lead}</h2>
  ${card(lead, lang, 'lead')}
  <div class="side-list">${rest.slice(0, 3).map((a) => card(a, lang, 'compact')).join('')}</div>
</section>
<section class="wrap">
  <h2 class="section-title">${t.latest}</h2>
  <div class="grid">${list.map((a) => card(a, lang)).join('')}</div>
</section>` + footer(lang));
  sitemap.push({ loc: abs(`${lang}/`), alt: abs(`${other}/`), lang, other, lastmod: sorted[0].updated });

  // Topics
  for (const [k, v] of Object.entries(t.topics)) {
    const items = list.filter((a) => a.topic === k);
    if (!items.length) continue;
    write(`${lang}/topic/${k}/index.html`, head({ lang, title: v, desc: `${v}: ${t.taglineLong}`, path: `${lang}/topic/${k}/`, altPath: `${other}/topic/${k}/` })
      + header(lang, rel(`${other}/topic/${k}/`)) + `
<section class="wrap page-head"><span class="chip t-${k}">${t.allTopics}</span><h1 class="display sm">${v}<span class="dot">.</span></h1></section>
<section class="wrap"><div class="grid">${items.map((a) => card(a, lang)).join('')}</div></section>` + footer(lang));
    sitemap.push({ loc: abs(`${lang}/topic/${k}/`), alt: abs(`${other}/topic/${k}/`), lang, other, lastmod: items[0].updated });
  }

  // Articles
  for (const a of list) {
    const L = a[lang];
    const sources = a.en.sources || [];
    const path = `${lang}/${a.slug}/`;
    const ogUrl = abs(`og/${a.slug}-${lang}.png`);
    og.push({ file: `og/${a.slug}-${lang}.png`, title: L.title, topic: t.topics[a.topic], topicKey: a.topic, lang });
    const toc = [...L.body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map((m) => ({ id: m[1], text: strip(m[2]) }));
    const body = L.body.replace(/<!--ad-->/g, adSlot(lang));
    const related = list.filter((x) => x.slug !== a.slug).sort((x, y) => (y.topic === a.topic) - (x.topic === a.topic)).slice(0, 3);
    const shareUrl = encodeURIComponent(abs(path)), shareText = encodeURIComponent(L.title);
    const jsonld = [
      { '@context': 'https://schema.org', '@type': 'NewsArticle', headline: L.title, description: L.dek, image: [ogUrl], datePublished: a.date + 'T08:00:00Z', dateModified: a.updated + 'T08:00:00Z', inLanguage: lang, mainEntityOfPage: abs(path), author: { '@type': 'Organization', name: t.by, url: abs(`${lang}/about/`) }, publisher: orgLd, citation: sources.map((s) => s.url) },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: L.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.home, item: abs(`${lang}/`) }, { '@type': 'ListItem', position: 2, name: t.topics[a.topic], item: abs(`${lang}/topic/${a.topic}/`) }, { '@type': 'ListItem', position: 3, name: L.title }] },
    ];
    write(`${path}index.html`, head({ lang, title: L.title, desc: L.dek, path, altPath: a[other] ? `${other}/${a.slug}/` : null, ogImage: ogUrl, type: 'article', jsonld })
      + header(lang, rel(a[other] ? `${other}/${a.slug}/` : `${other}/`)) + `
<article class="story">
  <header class="wrap story-head">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${rel(lang + '/')}">${t.home}</a><span>/</span><a href="${rel(`${lang}/topic/${a.topic}/`)}" class="t-${a.topic}">${t.topics[a.topic]}</a></nav>
    <h1 class="story-title">${L.title}</h1>
    <p class="dek">${L.dek}</p>
    <div class="byline">
      <span class="avatar"><span class="brand-dot"></span></span>
      <div><strong>${t.by}</strong><br><span class="muted">${t.published} <time datetime="${a.date}">${fmtDate(a.date, lang)}</time>${a.updated !== a.date ? ` · ${t.updated} <time datetime="${a.updated}">${fmtDate(a.updated, lang)}</time>` : ''} · ${t.readMins(a.readMins)}</span></div>
    </div>
  </header>
  <div class="wrap story-art">${art(a.art, L.title)}</div>
  <div class="wrap story-grid">
    <aside class="toc" aria-label="${t.contents}">
      <p class="toc-title">${t.contents}</p>
      <ol>${toc.map((h) => `<li><a href="#${h.id}">${h.text}</a></li>`).join('')}</ol>
      <div class="share">
        <p class="toc-title">${t.share}</p>
        <a class="sh wa" href="https://wa.me/?text=${shareText}%20${shareUrl}" target="_blank" rel="noopener" aria-label="WhatsApp">WhatsApp</a>
        <a class="sh tg" href="https://t.me/share/url?url=${shareUrl}&text=${shareText}" target="_blank" rel="noopener" aria-label="Telegram">Telegram</a>
        <a class="sh x" href="https://x.com/intent/post?url=${shareUrl}&text=${shareText}" target="_blank" rel="noopener" aria-label="X">X</a>
        <a class="sh fb" href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener" aria-label="Facebook">Facebook</a>
        <button class="sh copy" type="button" data-copied="${t.copied}">${t.copy}</button>
      </div>
    </aside>
    <div class="prose">
      <section class="tldr reveal"><h2 class="tldr-title"><span class="dot-ico"></span>${t.in30}</h2><ul>${L.tldr.map((x) => `<li>${x}</li>`).join('')}</ul></section>
      ${body}
      <section class="faq"><h2 id="faq">${t.faq}</h2>${L.faq.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</section>
      <section class="sources"><h2 id="sources">${t.sources}</h2><ol>${sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener nofollow">${s.name}</a></li>`).join('')}</ol><p class="muted small">${t.correction}</p></section>
    </div>
  </div>
</article>
<section class="wrap related"><h2 class="section-title">${t.related}</h2><div class="grid">${related.map((r) => card(r, lang)).join('')}</div></section>` + footer(lang));
    sitemap.push({ loc: abs(path), alt: a[other] ? abs(`${other}/${a.slug}/`) : null, lang, other, lastmod: a.updated, news: { title: L.title, date: a.date } });
  }

  // Static pages
  for (const p of pages) {
    const P = p[lang];
    const email = config.CONTACT_EMAIL;
    const bodyHtml = P.body
      .replace('{EMAIL_BLOCK_EN}', email ? `Email us at <a href="mailto:${email}">${email}</a>.` : 'Our public email address is being set up with our new domain. It will appear here shortly.')
      .replace('{EMAIL_BLOCK_AR}', email ? `راسلنا على <a href="mailto:${email}">${email}</a>.` : 'نعمل على إعداد بريدنا الإلكتروني العام مع نطاقنا الجديد، وسيظهر هنا قريبًا.');
    write(`${lang}/${p.slug}/index.html`, head({ lang, title: P.title, desc: strip(bodyHtml).slice(0, 155), path: `${lang}/${p.slug}/`, altPath: `${other}/${p.slug}/` })
      + header(lang, rel(`${other}/${p.slug}/`)) + `
<section class="wrap page-head"><h1 class="display sm">${P.title}<span class="dot">.</span></h1></section>
<section class="wrap"><div class="prose page-prose">${bodyHtml}</div></section>` + footer(lang));
    sitemap.push({ loc: abs(`${lang}/${p.slug}/`), alt: abs(`${other}/${p.slug}/`), lang, other, lastmod: '2026-12-09' });
  }

  // RSS
  write(`${lang}/feed.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${lang === 'ar' ? config.nameAr : config.name}</title><link>${abs(lang + '/')}</link><description>${esc(t.taglineLong)}</description><language>${lang}</language>
<atom:link href="${abs(lang + '/feed.xml')}" rel="self" type="application/rss+xml"/>
${list.map((a) => `<item><title>${esc(a[lang].title)}</title><link>${abs(`${lang}/${a.slug}/`)}</link><guid>${abs(`${lang}/${a.slug}/`)}</guid><pubDate>${new Date(a.date + 'T08:00:00Z').toUTCString()}</pubDate><description>${esc(a[lang].dek)}</description></item>`).join('\n')}
</channel></rss>`);
}

// Root: language chooser that redirects by browser language
write('index.html', `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${config.name} · ${config.nameAr}: Trending, explained</title>
<meta name="description" content="${esc(strings.en.taglineLong)}">
<link rel="canonical" href="${abs('en/')}">
<link rel="alternate" hreflang="en" href="${abs('en/')}"><link rel="alternate" hreflang="ar" href="${abs('ar/')}"><link rel="alternate" hreflang="x-default" href="${abs('en/')}">
<link rel="icon" href="${rel('favicon.svg')}" type="image/svg+xml">
<script>var l=(navigator.languages||[navigator.language||'en']).join(',').toLowerCase();location.replace('${rel('')}'+(/(^|,)ar/.test(l)?'ar/':'en/'));</script>
<style>body{font-family:system-ui;display:grid;place-items:center;min-height:100vh;margin:0;background:#F6F3EE;color:#141414}a{margin:0 1rem;color:#E8432E;font-size:1.25rem}</style>
</head><body><p><a href="${rel('en/')}">English</a><a href="${rel('ar/')}" lang="ar">العربية</a></p></body></html>`);

// 404
write('404.html', head({ lang: 'en', title: 'Page not found', desc: 'This page does not exist.', path: '404.html' }).replace('<meta name="robots" content="max-image-preview:large">', '<meta name="robots" content="noindex">')
  + header('en', rel('ar/')) + `<section class="wrap page-head center"><h1 class="display">404<span class="dot">.</span></h1><p class="lede">That page doesn’t exist. <a href="${rel('en/')}">Back to Nuqta</a> · <a href="${rel('ar/')}" lang="ar">العودة إلى نقطة</a></p></section>` + footer('en'));

// Sitemap (with hreflang alternates and Google News tags for recent articles)
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${sitemap.map((u) => `<url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod>${u.alt ? `<xhtml:link rel="alternate" hreflang="${u.lang}" href="${u.loc}"/><xhtml:link rel="alternate" hreflang="${u.other}" href="${u.alt}"/>` : ''}${u.news ? `<news:news><news:publication><news:name>${config.name}</news:name><news:language>${u.lang}</news:language></news:publication><news:publication_date>${u.news.date}</news:publication_date><news:title>${esc(u.news.title)}</news:title></news:news>` : ''}</url>`).join('\n')}
</urlset>`);

write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
if (config.ADSENSE_CLIENT) write('ads.txt', `google.com, ${config.ADSENSE_CLIENT.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`);
write('manifest.webmanifest', JSON.stringify({ name: `${config.name} · ${config.nameAr}`, short_name: config.name, start_url: rel('en/'), display: 'standalone', background_color: '#F6F3EE', theme_color: '#E8432E', icons: [{ src: rel('og/logo.png'), sizes: '512x512', type: 'image/png' }] }));
write('.nojekyll', '');

// ---------- Open Graph images (1200x630 PNG) ----------
const topicColor = { tech: '#2F5BEA', world: '#0F8A6C', science: '#8A4FD8', sports: '#D98A00' };
function wrapWords(text, max) {
  const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) { if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w; }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 4);
}
function ogSvg({ title, topic, topicKey, lang }) {
  const rtl = lang === 'ar';
  const lines = wrapWords(title, rtl ? 30 : 32);
  const fs = lines.length > 3 ? 54 : 62;
  const x = rtl ? 1120 : 80, anchor = rtl ? 'end' : 'start';
  const font = rtl ? 'Arial, Segoe UI, sans-serif' : 'Georgia, serif';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#F6F3EE"/>
<circle cx="${rtl ? 120 : 1080}" cy="520" r="230" fill="none" stroke="#E3DDD3" stroke-width="2"/><circle cx="${rtl ? 120 : 1080}" cy="520" r="160" fill="none" stroke="#E3DDD3" stroke-width="2"/><circle cx="${rtl ? 120 : 1080}" cy="520" r="90" fill="none" stroke="#E3DDD3" stroke-width="2"/>
<rect x="0" y="0" width="1200" height="12" fill="${topicColor[topicKey] || '#E8432E'}"/>
<text x="${x}" y="110" text-anchor="${anchor}" font-family="Arial, Segoe UI, sans-serif" font-size="30" font-weight="700" fill="${topicColor[topicKey] || '#E8432E'}">${esc(topic)}</text>
${lines.map((l, i) => `<text x="${x}" y="${200 + i * (fs * 1.22)}" text-anchor="${anchor}" font-family="${font}" font-size="${fs}" font-weight="700" fill="#141414">${esc(l)}</text>`).join('')}
<circle cx="${rtl ? 1101 : 99}" cy="560" r="19" fill="#E8432E"/>
<text x="${rtl ? 1066 : 134}" y="573" text-anchor="${anchor}" font-family="Arial, Segoe UI, sans-serif" font-size="38" font-weight="800" fill="#141414">${rtl ? config.nameAr : config.name}</text>
</svg>`;
}
try {
  const { Resvg } = await import('@resvg/resvg-js');
  const render = (svg, file) => write(file, new Resvg(svg, { font: { loadSystemFonts: true } }).render().asPng());
  for (const o of og) render(ogSvg(o), o.file);
  render(ogSvg({ title: strings.en.taglineLong, topic: 'Trending, explained · الترند بوضوح', topicKey: 'x', lang: 'en' }), 'og/default.png');
  render(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" rx="112" fill="#141414"/><circle cx="256" cy="256" r="96" fill="#E8432E"/></svg>`, 'og/logo.png');
} catch (e) { console.warn('OG images skipped:', e.message); }

console.log(`Built ${sitemap.length} pages + ${og.length} share images into docs/`);
