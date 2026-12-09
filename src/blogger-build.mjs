// Generates Blogger themes (Theme → Restore) and import files (Settings → Import content) for Nuqta and Ustadh.
// Usage: node blogger/build.mjs <nuqta-host> <ustadh-host>   e.g. nuqta-explained.blogspot.com ustadh-english.blogspot.com
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { articles } from '../nuqta/content/articles.mjs';
import { pages as nqPages } from '../nuqta/content/pages.mjs';
import { art } from '../nuqta/src/art.mjs';
import { strings } from '../nuqta/src/config.mjs';
import { guides } from '../ustadh/content/guides.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, 'out');
mkdirSync(OUT, { recursive: true });
const [NQ = 'nuqta.blogspot.com', US = 'ustadh.blogspot.com'] = process.argv.slice(2);
const GH = 'https://houssamelhajji01-alt.github.io';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cdataJs = (js) => `<script>//<![CDATA[\n${js}\n//]]></script>`;
const read = (p) => readFileSync(join(HERE, '..', p), 'utf8');

// ---------- Atom import file ----------
function atom({ host, title, entries }) {
  const blogId = String(Date.now());
  const now = new Date().toISOString();
  return `<?xml version='1.0' encoding='UTF-8'?>
<feed xmlns='http://www.w3.org/2005/Atom' xmlns:openSearch='http://a9.com/-/spec/opensearchrss/1.0/' xmlns:gd='http://schemas.google.com/g/2005' xmlns:thr='http://purl.org/syndication/thread/1.0'>
<id>tag:blogger.com,1999:blog-${blogId}</id><updated>${now}</updated><title type='text'>${esc(title)}</title>
<link rel='alternate' type='text/html' href='https://${host}/'/>
<author><name>${esc(title)}</name></author>
<generator version='7.00' uri='http://www.blogger.com'>Blogger</generator>
${entries.map((e, i) => `<entry>
<id>tag:blogger.com,1999:blog-${blogId}.${e.kind}-${1000 + i}</id>
<published>${e.date}T08:00:00.000+00:00</published><updated>${e.updated || e.date}T08:00:00.000+00:00</updated>
<category scheme='http://schemas.google.com/g/2005#kind' term='http://schemas.google.com/blogger/2008/kind#${e.kind}'/>
${(e.labels || []).map((l) => `<category scheme='http://www.blogger.com/atom/ns#' term='${esc(l)}'/>`).join('')}
<title type='text'>${esc(e.title)}</title>
<content type='html'>${esc(e.html)}</content>
<link rel='alternate' type='text/html' href='https://${host}${e.path}' title='${esc(e.title)}'/>
<author><name>${esc(title)}</name></author>
</entry>`).join('\n')}
</feed>`;
}

// ---------- NUQTA ----------
const NQ_LABEL = { tech: 'Tech', world: 'World', science: 'Science', sports: 'Sports' };
const nqPath = (slug, lang) => `/2026/12/${slug}${lang === 'ar' ? '-ar' : ''}.html`;
const nqEntries = [];
for (const a of articles) {
  for (const lang of ['en', 'ar']) {
    const L = a[lang], t = strings[lang], other = lang === 'en' ? 'ar' : 'en';
    let body = L.body.replace(/<!--ad-->/g, '');
    // internal links → Blogger permalinks
    body = body.replace(/href="\.\.\/([a-z0-9-]+)\/"/g, (_, s) => `href="${nqPath(s, lang)}"`);
    const sources = a.en.sources || [];
    const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: L.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
    const html = `<img class="og-img" src="${GH}/nuqta/og/${a.slug}-${lang}.png" alt="${esc(L.title)}" width="1200" height="630" />
<div class="nq-post lang-${lang}" dir="${t.dir}" lang="${lang}">
<p class="dek">${L.dek}</p>
<p class="alt-lang"><a href="${nqPath(a.slug, other)}" hreflang="${other}" lang="${other}">${lang === 'en' ? 'اقرأ هذا الشرح بالعربية ←' : 'Read this explainer in English →'}</a></p>
${art(a.art, L.title)}
<section class="tldr"><h2 class="tldr-title"><span class="dot-ico"></span>${t.in30}</h2><ul>${L.tldr.map((x) => `<li>${x}</li>`).join('')}</ul></section>
${body}
<section class="faq"><h2 id="faq">${t.faq}</h2>${L.faq.map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`).join('')}</section>
<section class="sources"><h2 id="sources">${t.sources}</h2><ol>${sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener nofollow">${s.name}</a></li>`).join('')}</ol><p class="muted small">${t.correction}</p></section>
<script type="application/ld+json">${JSON.stringify(faqLd)}</script>
</div>`;
    nqEntries.push({ kind: 'post', title: L.title, date: a.date, updated: a.updated, labels: [NQ_LABEL[a.topic], lang === 'en' ? 'English' : 'عربي'], path: nqPath(a.slug, lang), html });
  }
}
for (const p of nqPages) {
  for (const lang of ['en', 'ar']) {
    const P = p[lang];
    const body = P.body
      .replace(/href="\.\.\/([a-z]+)\/"/g, (_, s) => `href="/p/${s}${lang === 'ar' ? '-ar' : ''}.html"`)
      .replace('{EMAIL_BLOCK_EN}', 'Use the contact form on this page, or message us through our Telegram and WhatsApp channels.')
      .replace('{EMAIL_BLOCK_AR}', 'استعمل نموذج الاتصال في هذه الصفحة، أو راسلنا عبر قنواتنا على تيليغرام وواتساب.')
      .replace('We use, or may use, <strong>Google AdSense</strong>', 'We use, or may use, <strong>Google AdSense</strong>')
      .replace('The site is hosted on GitHub Pages, which may log technical data such as IP addresses for security. See GitHub’s privacy statement.', 'The site is hosted on Google’s Blogger platform, which may log technical data such as IP addresses. See Google’s privacy policy.')
      .replace('الموقع مستضاف على GitHub Pages التي قد تسجل بيانات تقنية مثل عناوين IP لأغراض أمنية. راجع بيان الخصوصية لدى GitHub.', 'الموقع مستضاف على منصة Blogger من جوجل، التي قد تسجل بيانات تقنية مثل عناوين IP. راجع سياسة خصوصية جوجل.')
      .replace('Our pages remember one setting in your browser, your light or dark theme choice, and that setting never leaves your device.', 'Our pages remember one setting in your browser, your light or dark theme choice, and that setting never leaves your device. Blogger itself may set cookies needed to run the site.');
    nqEntries.push({ kind: 'page', title: P.title, date: '2026-12-09', path: `/p/${p.slug}${lang === 'ar' ? '-ar' : ''}.html`, html: `<div class="nq-post lang-${lang}" dir="${strings[lang].dir}" lang="${lang}">${body}</div>` });
  }
}
writeFileSync(join(OUT, 'nuqta-import.xml'), atom({ host: NQ, title: 'Nuqta · نقطة', entries: nqEntries }));

// Nuqta theme
const nqCss = read('nuqta/assets/style.css').replace('body.lang-ar {', '.lang-ar {') + `
/* Blogger additions */
.og-img { display: none !important; }
.alt-lang { margin: 0 0 18px; } .alt-lang a { display: inline-block; font-weight: 700; font-size: .92rem; text-decoration: none; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); color: var(--ink) !important; }
.nq-post > .dek { font-size: clamp(1.1rem, 1.9vw, 1.3rem); color: var(--muted); margin: 0 0 18px; }
.nq-post > .art { background: var(--card); border: 1px solid var(--line); border-radius: calc(var(--radius) + 6px); overflow: hidden; padding: clamp(12px, 3vw, 36px); margin: 8px 0 28px; }
.nq-post > .art-hormuz { padding: 0; }
.story-head .labels { display: flex; gap: 12px; flex-wrap: wrap; }
.card-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
.grid.home .card:first-child { grid-column: 1 / -1; } .grid.home .card:first-child .card-link { flex-direction: row; } .grid.home .card:first-child .card-art { width: 58%; flex: none; border-bottom: 0; border-inline-end: 1px solid var(--line); } .grid.home .card:first-child h3 { font-size: clamp(1.5rem, 2.6vw, 2.2rem); } .grid.home .card:first-child .card-body { align-content: center; padding: 28px; }
@media (max-width: 760px) { .grid.home .card:first-child .card-link { flex-direction: column; } .grid.home .card:first-child .card-art { width: 100%; border-inline-end: 0; border-bottom: 1px solid var(--line); } }
.pager { display: flex; justify-content: space-between; margin: 32px 0; } .pager a { font-weight: 700; text-decoration: none; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); }
.page-title-bar { padding: 40px 0 0; }
.contact-form-wrap { max-width: 560px; } .contact-form-wrap input, .contact-form-wrap textarea { width: 100%; font: inherit; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); color: var(--ink); margin-bottom: 10px; }
.contact-form-wrap .contact-form-button-submit { cursor: pointer; background: var(--accent); color: #fff; border: 0; padding: 10px 22px; border-radius: 999px; font-weight: 700; }
.hidden-widgets { display: none; }
`;
const nqJs = read('nuqta/assets/app.js') + `
// Build "On this page" from the post's h2 headings
(() => { const box = document.querySelector('.toc ol'); if (!box) return; const hs = document.querySelectorAll('.post-body h2[id]'); if (!hs.length) { document.querySelector('.toc-list')?.remove(); return; } hs.forEach((h) => { const li = document.createElement('li'); li.innerHTML = '<a href="#' + h.id + '"></a>'; li.firstChild.textContent = h.textContent; box.appendChild(li); }); })();
// Arabic posts: flip page direction
(() => { if (document.querySelector('.post-body .lang-ar')) { document.body.classList.add('lang-ar'); document.documentElement.dir = 'rtl'; document.documentElement.lang = 'ar'; } })();
`;
const CONTACT_JS = "\n// Contact form only on the contact page\n(() => { if (location.pathname.indexOf('/p/contact') > -1) document.querySelector('.contact-form-wrap')?.classList.remove('hidden-widgets'); })();\n";
const nqTheme = theme({
  name: 'Nuqta', lang: 'en',
  fonts: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&amp;family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&amp;family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&amp;display=swap',
  css: nqCss, js: nqJs + CONTACT_JS, themeColor: '#F6F3EE',
  header: `<div class='progress' aria-hidden='true'><span></span></div>
<header class='site-header'><div class='wrap bar'>
  <a class='brand' expr:href='data:blog.homepageUrl'><span class='brand-dot'></span><span class='brand-word'>Nuqta</span></a>
  <nav class='topnav' aria-label='Topics'>
    <a class='t-tech' expr:href='data:blog.homepageUrl + &quot;search/label/Tech&quot;'>Tech &amp; AI</a>
    <a class='t-world' expr:href='data:blog.homepageUrl + &quot;search/label/World&quot;'>World</a>
    <a expr:href='data:blog.homepageUrl + &quot;search/label/English&quot;'>English</a>
  </nav>
  <div class='tools'>
    <a class='lang-switch' expr:href='data:blog.homepageUrl + &quot;search/label/عربي&quot;' lang='ar'>العربية</a>
    <button aria-label='Toggle dark mode' class='theme-btn' title='Toggle dark mode' type='button'><svg aria-hidden='true' height='20' viewBox='0 0 24 24' width='20'><path class='sun' d='M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.140 14.14-1.41-1.41M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z' fill='none' stroke='currentColor' stroke-linecap='round' stroke-width='2'/><path class='moon' d='M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z' fill='currentColor'/></svg></button>
  </div>
</div></header>`,
  homeHero: `<section class='hero'><div class='wrap hero-grid'>
  <div class='hero-copy'>
    <p class='eyebrow'><span class='live'></span>Now explaining · نشرح الآن</p>
    <h1 class='display'>Trending, explained<span class='dot'>.</span></h1>
    <p class='lede'>The stories everyone is talking about, explained clearly, checked carefully, and without the noise. <span lang='ar'>الترند، بوضوح.</span></p>
  </div>
  <div class='hero-art'>${art('radar', '')}</div>
</div></section>`,
  card: `<article class='card reveal'><a class='card-link' expr:href='data:post.url'>
  <div class='card-art'><b:if cond='data:post.featuredImage'><img expr:alt='data:post.title' expr:src='data:post.featuredImage' loading='lazy' width='1200' height='630'/></b:if></div>
  <div class='card-body'>
    <span class='chip'><b:loop index='i' values='data:post.labels' var='label'><b:if cond='data:i != 0'> · </b:if><data:label.name/></b:loop></span>
    <h3><data:post.title/></h3>
    <p class='meta'><data:post.date/></p>
  </div></a></article>`,
  single: `<article class='story'>
  <header class='wrap story-head'>
    <nav aria-label='Breadcrumb' class='crumbs'><a expr:href='data:blog.homepageUrl'>Nuqta</a><b:loop values='data:post.labels' var='label'><span>/</span><a expr:href='data:label.url'><data:label.name/></a></b:loop></nav>
    <h1 class='story-title'><data:post.title/></h1>
    <b:if cond='data:view.isPost'><div class='byline'><span class='avatar'><span class='brand-dot'></span></span><div><strong>Nuqta desk · فريق نقطة</strong><br/><span class='muted'><time expr:datetime='data:post.date.iso8601'><data:post.date/></time></span></div></div></b:if>
  </header>
  <div class='wrap story-grid'>
    <aside class='toc'>
      <div class='toc-list'><p class='toc-title'>On this page · في هذه الصفحة</p><ol></ol></div>
      <b:if cond='data:view.isPost'><div class='share'>
        <p class='toc-title'>Share · شارك</p>
        <a class='sh wa' expr:href='&quot;https://wa.me/?text=&quot; + data:post.url' rel='noopener' target='_blank'>WhatsApp</a>
        <a class='sh tg' expr:href='&quot;https://t.me/share/url?url=&quot; + data:post.url' rel='noopener' target='_blank'>Telegram</a>
        <a class='sh x' expr:href='&quot;https://x.com/intent/post?url=&quot; + data:post.url' rel='noopener' target='_blank'>X</a>
        <a class='sh fb' expr:href='&quot;https://www.facebook.com/sharer/sharer.php?u=&quot; + data:post.url' rel='noopener' target='_blank'>Facebook</a>
        <button class='sh copy' data-copied='Copied' type='button'>Copy link</button>
      </div></b:if>
    </aside>
    <div class='prose post-body'><data:post.body/></div>
  </div>
</article>`,
  footer: `<footer class='site-footer'><div class='wrap foot'>
  <div><a class='brand' expr:href='data:blog.homepageUrl'><span class='brand-dot'></span><span class='brand-word'>Nuqta · نقطة</span></a><p class='muted'>Independent explainers. We verify before we publish. · شروحات مستقلة. نتحقق قبل أن ننشر.</p></div>
  <nav class='foot-links'>
    <a expr:href='data:blog.homepageUrl + &quot;p/about.html&quot;'>About</a>
    <a expr:href='data:blog.homepageUrl + &quot;p/standards.html&quot;'>Editorial standards</a>
    <a expr:href='data:blog.homepageUrl + &quot;p/privacy.html&quot;'>Privacy policy</a>
    <a expr:href='data:blog.homepageUrl + &quot;p/contact.html&quot;'>Contact</a>
    <a expr:href='data:blog.homepageUrl + &quot;p/about-ar.html&quot;' lang='ar'>من نحن</a>
    <a expr:href='data:blog.homepageUrl + &quot;p/privacy-ar.html&quot;' lang='ar'>سياسة الخصوصية</a>
  </nav>
</div><div class='wrap fine muted'>© 2026 Nuqta</div></footer>`,
});
writeFileSync(join(OUT, 'nuqta-theme.xml'), nqTheme);

// ---------- USTADH ----------
const SECTIONS = { exam: 'Exam strategy', grammar: 'Grammar', language: 'Language', writing: 'Writing', vocabulary: 'Vocabulary' };
const usPath = (slug) => `/2026/12/${slug}.html`;
const usEntries = guides.map((g, idx) => {
  const next = guides[(idx + 1) % guides.length];
  const quiz = g.quiz ? `<section class="quiz" data-slug="${g.slug}"><div class="quiz-head"><h2 id="practice">Practice</h2><div class="score"><span class="score-n">0</span>/<span>${g.quiz.length}</span></div></div>
${g.quiz.map((q, i) => `<fieldset class="q" data-a="${q.a}"><legend><b>${i + 1}.</b> ${q.q}</legend><div class="opts">${q.o.map((o, j) => `<button type="button" class="opt" data-i="${j}">${o}</button>`).join('')}</div><p class="why" hidden>${q.why}</p></fieldset>`).join('\n')}
<div class="quiz-end" hidden><p class="big"></p><button type="button" class="btn retry">Try again</button></div></section>` : '';
  const decks = g.decks ? g.decks.map((d, k) => `<section class="deck"><h2 id="deck-${k}">${d.unit}</h2><div class="cards">${d.cards.map(([en, ar, ex]) => `<button type="button" class="flash" aria-label="${esc(en)}: flip card"><span class="face front"><b>${en}</b><small>Tap to flip</small></span><span class="face back"><b lang="ar" dir="rtl">${ar}</b><small>${ex}</small></span></button>`).join('')}</div></section>`).join('') : '';
  const html = `<img class="og-img" src="${GH}/ustadh/og/${g.slug}.png" alt="${esc(g.title)}" width="1200" height="630" />
<div class="us-post s-${g.section}">
<p class="dek">${g.dek}</p>
<p class="dek-ar" lang="ar" dir="rtl">${g.ar}</p>
${g.body.replace(/<!--ad-->/g, '')}
${decks}${quiz}
<button type="button" class="btn mark-done" data-slug="${g.slug}">Mark this guide as done ✓</button>
<a class="next" href="${usPath(next.slug)}"><small>Next guide</small><b>${next.title}</b></a>
</div>`;
  return { kind: 'post', title: g.title, date: '2026-12-09', labels: [SECTIONS[g.section]], path: usPath(g.slug), html };
});
const usStatic = {
  about: ['About Ustadh', `<p class="lede">Ustadh (أستاذ, “teacher”) is a free website that helps Moroccan 2BAC students prepare for the English national exam.</p><p>It is written by an English teacher in Morocco who teaches 2BAC classes. Each guide follows the structure of recent national exam papers and the topics of the 2BAC units, and turns them into short lessons with instant-feedback practice.</p><h2>Our principles</h2><ul><li><strong>Accurate:</strong> lessons are checked against recent exam papers and official frameworks.</li><li><strong>Free:</strong> no paywalls and no sign-up. Ads keep the site free.</li><li><strong>Respectful:</strong> family-friendly content. We block ad categories such as gambling, alcohol and dating.</li></ul><p class="note">Ustadh is an independent project and is not affiliated with the Ministry of National Education. Always check official announcements for exam dates and rules.</p>`],
  privacy: ['Privacy policy', `<p class="lede">Last updated: December 9, 2026.</p><h2>What we collect</h2><p>There are no accounts. Your quiz scores and “done” marks are saved only in your own browser (localStorage) and are never sent to us. Blogger itself may set cookies needed to run the site.</p><h2>Advertising and cookies</h2><p>We use, or may use, <strong>Google AdSense</strong> to show ads. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this and other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the internet. You can opt out of personalised advertising in <a href="https://adssettings.google.com" rel="nofollow">Google Ads Settings</a> or at <a href="https://www.aboutads.info/choices/" rel="nofollow">aboutads.info</a>. Learn <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow">how Google uses information from sites that use its services</a>.</p><p>Where required by law (for example in the EEA, the UK and Switzerland), we ask for consent before personalised ads are shown, using a Google-certified consent message.</p><h2>Students</h2><p>The site is designed for secondary-school students. We do not knowingly collect personal information from anyone.</p><h2>Hosting</h2><p>The site is hosted on Google’s Blogger platform. See Google’s privacy policy.</p>`],
  contact: ['Contact', `<p class="lede">Questions, corrections or lesson requests are welcome.</p><p>Use the contact form on this page. We read every message.</p>`],
};
for (const [slug, [title, body]] of Object.entries(usStatic)) usEntries.push({ kind: 'page', title, date: '2026-12-09', path: `/p/${slug}.html`, html: `<div class="us-post">${body}</div>` });
writeFileSync(join(OUT, 'ustadh-import.xml'), atom({ host: US, title: 'Ustadh: 2BAC English', entries: usEntries }));

const usStar = (cls = '') => `<svg aria-hidden='true' class='star ${cls}' viewBox='-50 -50 100 100'><g><rect height='60' width='60' x='-30' y='-30'/><rect height='60' transform='rotate(45)' width='60' x='-30' y='-30'/></g><circle r='11'/></svg>`;
const usCss = read('ustadh/assets/style.css') + `
/* Blogger additions */
.og-img { display: none !important; }
.us-post > .dek { font-size: 1.15rem; color: var(--muted); margin: 0 0 8px; } .us-post > .dek-ar { color: var(--muted); margin: 0 0 18px; }
.gcard .gthumb { border-radius: 14px; overflow: hidden; aspect-ratio: 1200 / 630; margin: -6px -6px 6px; } .gcard .gthumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.pager { display: flex; justify-content: space-between; margin: 32px 0; } .pager a { font-weight: 700; text-decoration: none; padding: 10px 18px; border-radius: 999px; border: 1px solid var(--line); background: var(--card); }
.contact-form-wrap { max-width: 560px; } .contact-form-wrap input, .contact-form-wrap textarea { width: 100%; font: inherit; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); margin-bottom: 10px; }
.contact-form-wrap .contact-form-button-submit { cursor: pointer; background: var(--green); color: #fff; border: 0; padding: 10px 22px; border-radius: 999px; font-weight: 700; }
.lesson-head .labels a { text-decoration: none; }
.hidden-widgets { display: none; }
`;
const usJs = read('ustadh/assets/app.js') + `
(() => { const box = document.querySelector('.toc ol'); if (!box) return; const hs = document.querySelectorAll('.post-body h2[id]'); if (!hs.length) { box.parentNode.querySelector('p')?.remove(); return; } hs.forEach((h) => { const li = document.createElement('li'); li.innerHTML = '<a href="#' + h.id + '"></a>'; li.firstChild.textContent = h.textContent; box.appendChild(li); }); })();
`;
const usTheme = theme({
  name: 'Ustadh', lang: 'en',
  fonts: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&amp;family=Inter:wght@400;500;600;700&amp;family=IBM+Plex+Sans+Arabic:wght@400;600&amp;display=swap',
  css: usCss, js: usJs + CONTACT_JS, themeColor: '#0B4A3B',
  header: `<div class='progress' aria-hidden='true'><span></span></div>
<header class='site-header'><div class='wrap bar'>
  <a class='brand' expr:href='data:blog.homepageUrl'>${usStar('logo')}<span>Ustadh</span><em>2BAC English</em></a>
  <nav class='nav'>
    <a expr:href='data:blog.homepageUrl + &quot;search/label/Grammar&quot;'>Grammar</a>
    <a expr:href='data:blog.homepageUrl + &quot;search/label/Writing&quot;'>Writing</a>
    <a expr:href='data:blog.homepageUrl + &quot;search/label/Vocabulary&quot;'>Vocabulary</a>
    <a class='cta' expr:href='data:blog.homepageUrl + &quot;2026/12/exam-structure-and-strategy.html&quot;'>Start here</a>
  </nav>
</div></header>`,
  homeHero: `<section class='hero'>
  <div aria-hidden='true' class='pattern'>${Array.from({ length: 5 }, (_, i) => usStar('p' + i)).join('')}</div>
  <div class='wrap hero-grid'>
    <div>
      <p class='pill'><span class='pulse'></span>2BAC · National exam 2027</p>
      <h1>Ace your 2BAC English exam<span class='gold'>.</span></h1>
      <p class='lede'>Clear lessons, real exam strategy and instant-feedback practice, written by an English teacher who teaches 2BAC classes. Free, forever.</p>
      <p class='lede-ar' dir='rtl' lang='ar'>استعد للامتحان الوطني في اللغة الإنجليزية بدروس واضحة وتمارين تفاعلية، مجانًا.</p>
      <div class='hero-cta'><a class='btn' expr:href='data:blog.homepageUrl + &quot;2026/12/exam-structure-and-strategy.html&quot;'>Start with the exam map →</a><a class='btn ghost' expr:href='data:blog.homepageUrl + &quot;2026/12/vocabulary-by-unit.html&quot;'>Flashcards</a></div>
    </div>
    <div class='count-card' data-date='2027-06-01'>
      <p class='cc-label'>Expected start of the national exam</p>
      <div class='cc-num'><span class='cc-days'>–</span><small>days</small></div>
      <div class='ring'><svg viewBox='0 0 120 120'><circle cx='60' cy='60' r='52'/><circle class='ring-fg' cx='60' cy='60' r='52'/></svg><span class='ring-txt'><b class='prog-n'>0</b>/${guides.length}<small>guides done</small></span></div>
      <p class='cc-note'>Based on the published 2027 calendar (normal session from June 1). Always confirm with the Ministry’s official announcement.</p>
    </div>
  </div>
</section>
<section class='wrap exam-strip reveal'><div><b>15</b><span>Comprehension</span></div><div><b>15</b><span>Language</span></div><div><b>10</b><span>Writing</span></div><div class='tot'><b>40</b><span>Total marks</span></div></section>`,
  card: `<a class='gcard reveal' expr:href='data:post.url'>
  <b:if cond='data:post.featuredImage'><span class='gthumb'><img expr:alt='data:post.title' expr:src='data:post.featuredImage' loading='lazy'/></span></b:if>
  <span class='gsec'><b:loop index='i' values='data:post.labels' var='label'><b:if cond='data:i != 0'> · </b:if><data:label.name/></b:loop></span>
  <h3><data:post.title/></h3>
  <span class='gmeta'><data:post.snippets.short/></span>
</a>`,
  single: `<article class='lesson'>
  <header class='lesson-head s-exam'><div class='wrap'>
    <nav class='crumbs labels'><a expr:href='data:blog.homepageUrl'>Ustadh</a><b:loop values='data:post.labels' var='label'> / <a expr:href='data:label.url'><data:label.name/></a></b:loop></nav>
    <h1><data:post.title/></h1>
    <b:if cond='data:view.isPost'><p class='meta'>By an English teacher · <data:post.date/></p></b:if>
  </div></header>
  <div class='wrap lesson-grid'>
    <aside class='toc'><p>On this page</p><ol></ol>
      <b:if cond='data:view.isPost'><div class='share'><a expr:href='&quot;https://wa.me/?text=&quot; + data:post.url' rel='noopener' target='_blank'>Share on WhatsApp</a><a expr:href='&quot;https://t.me/share/url?url=&quot; + data:post.url' rel='noopener' target='_blank'>Telegram</a></div></b:if>
    </aside>
    <div class='prose post-body'><data:post.body/></div>
  </div>
</article>`,
  footer: `<footer class='site-footer'><div class='wrap foot'>
  <div><a class='brand' expr:href='data:blog.homepageUrl'>${usStar('logo')}<span>Ustadh</span></a><p>Free, clear preparation for the Moroccan 2BAC English national exam, written by an English teacher who teaches 2BAC classes.</p></div>
  <nav><a expr:href='data:blog.homepageUrl + &quot;p/about.html&quot;'>About</a><a expr:href='data:blog.homepageUrl + &quot;p/privacy.html&quot;'>Privacy policy</a><a expr:href='data:blog.homepageUrl + &quot;p/contact.html&quot;'>Contact</a></nav>
</div><div class='wrap fine'>© 2026 Ustadh. Not affiliated with the Ministry of National Education.</div></footer>`,
  gridClass: 'ggrid',
});
writeFileSync(join(OUT, 'ustadh-theme.xml'), usTheme);

// ---------- shared theme skeleton ----------
function theme({ name, fonts, css, js, header, homeHero, card, single, footer, themeColor, gridClass = 'grid home' }) {
  return `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:defaultwidgetversion='2' b:layoutsVersion='3' b:responsive='true' b:templateVersion='1.0.0' lang='en' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
<head>
<meta content='width=device-width, initial-scale=1' name='viewport'/>
<title><b:if cond='data:view.isHomepage'><data:blog.title.escaped/><b:else/><data:view.title.escaped/> | ${name}</b:if></title>
<b:include data='blog' name='all-head-content'/>
<meta expr:content='&quot;${themeColor}&quot;' name='theme-color'/>
<meta content='max-image-preview:large' name='robots'/>
<link href='https://fonts.googleapis.com' rel='preconnect'/><link crossorigin='anonymous' href='https://fonts.gstatic.com' rel='preconnect'/>
<link expr:href='&quot;${fonts}&quot;' rel='stylesheet'/>
<script>try{var m=localStorage.getItem(&#39;theme&#39;);if(m)document.documentElement.dataset.theme=m}catch(e){}</script>
<b:skin version='1.0.0'><![CDATA[
${css}
]]></b:skin>
</head>
<body>
<a class='skip' href='#content'>Skip to content</a>
${header}
<main id='content'>
<b:section class='posts' id='page_body' maxwidgets='1' showaddelement='no'>
<b:widget id='Blog1' locked='true' title='Posts' type='Blog' version='2' visible='true'>
<b:includable id='main'>
<b:if cond='data:view.isSingleItem'>
  <b:loop values='data:posts' var='post'>
${single}
  </b:loop>
<b:else/>
  <b:if cond='data:view.isHomepage'>
${homeHero}
  </b:if>
  <section class='wrap'>
    <b:if cond='data:view.isLabelSearch'><h1 class='section-title sec-title'><data:view.search.label/></h1><b:else/><h2 class='section-title sec-title'>Latest · الأحدث</h2></b:if>
    <div class='${gridClass}'>
      <b:loop values='data:posts' var='post'>
${card}
      </b:loop>
    </div>
    <div class='pager'>
      <b:if cond='data:newerPageUrl'><a expr:href='data:newerPageUrl'>← Newer</a><b:else/><span></span></b:if>
      <b:if cond='data:olderPageUrl'><a expr:href='data:olderPageUrl'>Older →</a></b:if>
    </div>
  </section>
</b:if>
</b:includable>
</b:widget>
</b:section>
<div class='wrap contact-form-wrap hidden-widgets'>
<b:section id='contact' showaddelement='no'>
<b:widget id='ContactForm1' locked='false' title='Contact form' type='ContactForm' version='2' visible='true'/>
</b:section>
</div>
</main>
${footer}
${cdataJs(js)}
</body>
</html>`;
}
console.log('Wrote', ['nuqta-theme.xml', 'nuqta-import.xml', 'ustadh-theme.xml', 'ustadh-import.xml'].map((f) => join(OUT, f)).join('\n'));
