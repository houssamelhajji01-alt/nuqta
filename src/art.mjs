// Original animated SVG illustrations. Colors come from CSS variables so they work in light and dark mode.
// Animations are CSS-driven (see .art rules in style.css) and switch off under prefers-reduced-motion.

export function art(key, label = '') {
  const svg = ART[key] || ART.radar;
  return label ? `<figure class="art art-${key}" role="img" aria-label="${label.replace(/"/g, "&quot;")}">${svg}</figure>` : `<figure class="art art-${key}" aria-hidden="true">${svg}</figure>`;
}

const ART = {
  radar: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="rg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="var(--accent)" stop-opacity=".35"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></radialGradient>
    <linearGradient id="sweep" x1="0" x2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity="0"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".45"/></linearGradient>
  </defs>
  <g transform="translate(400 225)">
    <circle r="200" fill="none" stroke="var(--line)" />
    <circle r="150" fill="none" stroke="var(--line)" />
    <circle r="100" fill="none" stroke="var(--line)" />
    <circle r="50" fill="none" stroke="var(--line)" />
    <line x1="-210" x2="210" stroke="var(--line)" /><line y1="-210" y2="210" stroke="var(--line)" />
    <g class="sweep"><path d="M0 0 L200 0 A200 200 0 0 0 141 -141 Z" fill="url(#sweep)"/></g>
    <g class="blip" style="--d:0s"><circle cx="-120" cy="-60" r="7" fill="var(--accent)"/><circle cx="-120" cy="-60" r="7" class="ring" fill="none" stroke="var(--accent)"/></g>
    <g class="blip" style="--d:1.1s"><circle cx="90" cy="-130" r="6" fill="var(--t-tech)"/><circle cx="90" cy="-130" r="6" class="ring" fill="none" stroke="var(--t-tech)"/></g>
    <g class="blip" style="--d:2.2s"><circle cx="140" cy="70" r="8" fill="var(--t-world)"/><circle cx="140" cy="70" r="8" class="ring" fill="none" stroke="var(--t-world)"/></g>
    <g class="blip" style="--d:3.1s"><circle cx="-60" cy="120" r="5" fill="var(--t-science)"/><circle cx="-60" cy="120" r="5" class="ring" fill="none" stroke="var(--t-science)"/></g>
    <circle r="10" fill="var(--ink)"/><circle r="10" fill="url(#rg)" class="core"/>
  </g>
</svg>`,

  glasses: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lens" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--t-tech)" stop-opacity=".22"/><stop offset="1" stop-color="var(--accent)" stop-opacity=".12"/></linearGradient>
    <linearGradient id="glint" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="lensclip"><rect x="170" y="170" width="200" height="130" rx="52"/><rect x="430" y="170" width="200" height="130" rx="52"/></clipPath>
  </defs>
  <g class="float">
    <path d="M150 200 Q120 196 96 214" fill="none" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>
    <path d="M650 200 Q680 196 704 214" fill="none" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>
    <rect x="170" y="170" width="200" height="130" rx="52" fill="url(#lens)" stroke="var(--ink)" stroke-width="12"/>
    <rect x="430" y="170" width="200" height="130" rx="52" fill="url(#lens)" stroke="var(--ink)" stroke-width="12"/>
    <path d="M370 214 Q400 192 430 214" fill="none" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/>
    <circle cx="168" cy="190" r="5" fill="var(--accent)" class="led"/>
    <g clip-path="url(#lensclip)"><rect class="glint" x="-200" y="150" width="120" height="180" fill="url(#glint)" transform="skewX(-20)"/></g>
    <g class="hud"><rect x="455" y="212" width="90" height="8" rx="4" fill="var(--t-tech)"/><rect x="455" y="230" width="140" height="8" rx="4" fill="var(--t-tech)" opacity=".55"/><rect x="455" y="248" width="110" height="8" rx="4" fill="var(--t-tech)" opacity=".35"/></g>
  </g>
  <g class="wave" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round">
    <path d="M60 330 q10 -20 20 0 t20 0 t20 0" style="--d:0s"/>
    <path d="M680 120 q10 -20 20 0 t20 0 t20 0" style="--d:.8s"/>
  </g>
  <g class="spark" fill="var(--accent)"><path d="M640 330 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z"/><path d="M120 110 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4z" style="--d:1.2s"/></g>
</svg>`,

  translate: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  <g class="bubble" style="--d:0s">
    <rect x="70" y="110" width="270" height="150" rx="34" fill="var(--card)" stroke="var(--ink)" stroke-width="6"/>
    <path d="M120 258 l-22 44 52 -42" fill="var(--card)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <text x="205" y="172" text-anchor="middle" font-size="34" font-weight="700" fill="var(--ink)" font-family="IBM Plex Sans Arabic, sans-serif">مرحبا</text>
    <g class="eq" fill="var(--t-world)">${bars(130, 196, 14)}</g>
  </g>
  <g class="bubble" style="--d:.6s">
    <rect x="460" y="150" width="270" height="150" rx="34" fill="var(--card)" stroke="var(--ink)" stroke-width="6"/>
    <path d="M680 298 l22 44 -52 -42" fill="var(--card)" stroke="var(--ink)" stroke-width="6" stroke-linejoin="round"/>
    <text x="595" y="212" text-anchor="middle" font-size="34" font-weight="700" fill="var(--ink)" font-family="Inter, sans-serif">Hello</text>
    <g class="eq" fill="var(--t-tech)">${bars(520, 236, 14)}</g>
  </g>
  <path class="flow" d="M345 190 C 400 150, 420 250, 455 220" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 14"/>
  <g class="clock"><circle cx="400" cy="360" r="34" fill="none" stroke="var(--line)" stroke-width="6"/><path class="hand" d="M400 360 L400 336" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/><text x="452" y="368" font-size="22" font-weight="700" fill="var(--muted)" font-family="Inter, sans-serif">&lt; 2 s</text></g>
</svg>`,

  hormuz: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="450" fill="var(--sea)"/>
  <path d="M0 0 H800 V120 C700 110 640 150 560 150 C520 150 500 175 470 190 C430 205 380 170 320 150 C240 125 140 140 0 130 Z" fill="var(--land)"/>
  <path d="M0 450 V250 C80 240 160 270 240 300 C300 320 360 300 400 270 C430 248 455 232 480 236 C500 240 505 262 520 270 C560 290 640 280 800 300 V450 Z" fill="var(--land)"/>
  <text x="150" y="70" font-size="26" font-weight="700" fill="var(--muted)" font-family="Inter, sans-serif" letter-spacing="3">IRAN</text>
  <text x="560" y="400" font-size="22" font-weight="700" fill="var(--muted)" font-family="Inter, sans-serif" letter-spacing="3">OMAN</text>
  <text x="90" y="390" font-size="20" font-weight="700" fill="var(--muted)" font-family="Inter, sans-serif" letter-spacing="2">ARABIAN PENINSULA</text>
  <text x="140" y="205" font-size="18" font-style="italic" fill="var(--muted)" font-family="Newsreader, serif">Persian Gulf</text>
  <text x="620" y="225" font-size="18" font-style="italic" fill="var(--muted)" font-family="Newsreader, serif">Gulf of Oman</text>
  <path id="lane" d="M60 225 C 220 215, 330 222, 420 214 S 560 215, 760 238" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="8 10" class="flow"/>
  <g class="ship" style="--d:0s"><rect x="-14" y="-5" width="28" height="10" rx="4" fill="var(--ink)"/></g>
  <g class="ship" style="--d:-3s"><rect x="-14" y="-5" width="28" height="10" rx="4" fill="var(--ink)"/></g>
  <g class="ship" style="--d:-6s"><rect x="-14" y="-5" width="28" height="10" rx="4" fill="var(--ink)"/></g>
  <g transform="translate(470 196)"><line y1="-8" y2="48" stroke="var(--ink)" stroke-width="2"/><circle r="5" fill="var(--accent)" class="pulse"/><text x="12" y="-10" font-size="17" font-weight="700" fill="var(--ink)" font-family="Inter, sans-serif">≈ 33 km wide</text></g>
  <text x="790" y="440" text-anchor="end" font-size="12" fill="var(--muted)" font-family="Inter, sans-serif">Schematic, not to scale</text>
</svg>`,

  weights: `<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">
  ${network()}
  <g class="dl" transform="translate(660 300)">
    <rect x="-56" y="-56" width="112" height="112" rx="28" fill="var(--card)" stroke="var(--ink)" stroke-width="6"/>
    <path class="arrow" d="M0 -26 V18 M-20 0 L0 20 L20 0" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="-24" y1="34" x2="24" y2="34" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>
  </g>
</svg>`,
};

function bars(x, y, n) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const h = 8 + ((i * 37) % 28);
    s += `<rect x="${x + i * 11}" y="${y + 20 - h / 2}" width="6" height="${h}" rx="3" style="--i:${i}"/>`;
  }
  return s;
}

function network() {
  const cols = [[90, [120, 225, 330]], [250, [80, 170, 260, 350]], [410, [80, 170, 260, 350]], [560, [150, 250]]];
  let edges = '', nodes = '', k = 0;
  for (let c = 0; c < cols.length - 1; c++) {
    const [x1, ys1] = cols[c], [x2, ys2] = cols[c + 1];
    for (const a of ys1) for (const b of ys2) {
      edges += `<line x1="${x1}" y1="${a}" x2="${x2}" y2="${b}" stroke="var(--line)" stroke-width="2"/>`;
      if ((k++ % 3) === 0) edges += `<line class="pulse-edge" x1="${x1}" y1="${a}" x2="${x2}" y2="${b}" stroke="var(--accent)" stroke-width="3" style="--d:${(k % 7) * 0.35}s"/>`;
    }
  }
  cols.forEach(([x, ys], c) => ys.forEach((y, i) => {
    nodes += `<circle cx="${x}" cy="${y}" r="16" fill="var(--card)" stroke="var(--ink)" stroke-width="5"/><circle class="node-glow" cx="${x}" cy="${y}" r="7" fill="${['var(--t-tech)', 'var(--accent)', 'var(--t-science)', 'var(--t-world)'][c]}" style="--d:${(c + i) * 0.3}s"/>`;
  }));
  return edges + nodes;
}
