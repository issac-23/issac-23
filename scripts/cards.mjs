// Project cards + About card, same pixel-world palette as world.mjs. Static content, regenerate by hand.
import fs from 'fs';
const F = "font-family=\"'Trebuchet MS','Segoe UI',Arial,sans-serif\"", M = "font-family=\"ui-monospace,Consolas,monospace\"";
const T = {
  dark: { bg1: '#0f2233', bg2: '#0a1522', edge: '#35a8cc', ink: '#e6eef2', sub: '#9fb8c8', chip: '#14324a', chipInk: '#9be7ff', mortar: '#2a201b', ball: '#e6c04a', live: '#3fb950' },
  light: { bg1: '#eaf7ff', bg2: '#cfe9f8', edge: '#35a8cc', ink: '#0e4155', sub: '#2b6f8a', chip: '#ffffff', chipInk: '#0e4155', mortar: '#a36d4a', ball: '#f0c850', live: '#2a9d4a' },
};
const cards = [
  ['tally', 'Tally', ['Charts your savings over the next year', 'and marks the month you would run out.', 'Spend broken down by category and store.'], ['Next.js', 'TypeScript', 'Supabase'], 'https://tally-issac.vercel.app/', ['#ffe9f1', '#f2aec8'], 'M-9-5h18v11h-18zM-3-8h6v3h-6zM0-3a4 4 0 1 1 0 8a4 4 0 0 1 0-8z'],
  ['dcf', 'DCF Valuation Model', ['Type in a ticker and get an estimated', 'fair value per share, with a sensitivity', 'grid. Uses Yahoo Finance market data.'], ['Python', 'Streamlit', 'pandas'], 'https://dcf-calculator-issac.streamlit.app/', ['#e4f6e2', '#9ed59a'], 'M-9 6l5-8 4 5 5-9v12z'],
  ['site', 'Personal site', ['A Nintendo DSi home menu as a website,', 'with live Spotify data and layout shift', 'held under 0.01, tested in Playwright.'], ['Next.js', 'TypeScript', 'Playwright'], 'https://www.issac-ip.com', ['#e9e2f6', '#b7a7d8'], 'M-9-6h18v12h-18zM-5-2h10v4h-10z'],
  ['drift', 'drift', ['A floating to-do orb for the Windows', 'desktop, with a Claude connector for', 'adding tasks from chat.'], ['Windows', 'Claude', 'To-do'], '', ['#fff2d9', '#f0ca85'], 'M0-9a9 9 0 1 1 0 18a9 9 0 0 1 0-18zM0-4a4 4 0 1 0 0 8a4 4 0 0 0 0-8z'],
  ['tend', 'tend', ['A quiet, local-first habit tracker PWA', 'with a weekly reflection chat.', ''], ['PWA', 'Local-first', 'Habits'], '', ['#ffeede', '#f5b878'], 'M0 8v-8M0 0q-8 0-8-8q8 0 8 8M0 0q8 0 8-8q-8 0-8 8'],
  ['more', 'More on GitHub', ['9 public repos, from data dashboards', 'to course projects and side builds.', ''], ['github.com/issac-23'], 'https://github.com/issac-23?tab=repositories', ['#fdfdfd', '#c9d3da'], 'M-9-6h18v12h-18zM-9-6l9 7 9-7'],
];
for (const n of ['dark', 'light']) {
  const t = T[n];
  for (const [id, title, lines, tags, live, face, glyph] of cards) {
    const chips = tags.map((x, i) => { const w = x.length * 8 + 22, x0 = 24 + tags.slice(0, i).reduce((a, y) => a + y.length * 8 + 30, 0); return `<rect x="${x0}" y="132" width="${w}" height="24" rx="12" fill="${t.chip}" stroke="${t.edge}" stroke-opacity=".5"/><text x="${x0 + w / 2}" y="148" text-anchor="middle" ${M} font-size="12" fill="${t.chipInk}">${x}</text>`; }).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="176" viewBox="0 0 440 176" role="img" aria-label="${title}: ${lines.join(' ').trim()}"><style>.bob{animation:bob 3s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-3px)}}.dot{animation:pulse 1.6s ease-in-out infinite}@keyframes pulse{50%{opacity:.25}}</style><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${face[0]}"/><stop offset="1" stop-color="${face[1]}"/></linearGradient></defs>
<rect x="1.5" y="1.5" width="437" height="173" rx="16" fill="url(#bg)" stroke="${t.edge}" stroke-width="3"/>
<g transform="translate(52 52)"><g class="bob"><rect x="-27" y="-27" width="54" height="54" rx="11" fill="url(#f)" stroke="${t.edge}" stroke-width="2"/><path d="${glyph}" fill="#0e4155" fill-opacity=".75" fill-rule="evenodd" stroke="#0e4155" stroke-opacity=".6"/></g></g>
<text x="96" y="46" ${F} font-size="21" font-weight="800" fill="${t.ink}">${title}</text>
${live ? `<g transform="translate(96 58)"><circle class="dot" cx="5" cy="6" r="4" fill="${t.live}"/><text x="14" y="10" ${M} font-size="11" letter-spacing="1" fill="${t.live}">${id === 'more' ? 'OPEN' : 'LIVE'}</text></g>` : `<text x="96" y="68" ${M} font-size="11" letter-spacing="1" fill="${t.sub}">REPO</text>`}
${lines.map((l, i) => `<text x="24" y="${96 + i * 0}" opacity="0"></text>`).join('')}
${lines.map((l, i) => `<text x="24" y="${100 + i * 0}" opacity="0"/>`).join('').slice(0, 0)}
<text x="24" y="92" ${F} font-size="13.5" fill="${t.sub}">${lines[0]}</text><text x="24" y="109" ${F} font-size="13.5" fill="${t.sub}">${lines[1]}</text><text x="24" y="126" ${F} font-size="13.5" fill="${t.sub}" opacity="${lines[2] ? 1 : 0}">${lines[2]}</text>${chips}</svg>`;
    fs.writeFileSync(`world/card-${id}-${n}.svg`, svg.replace(/^\s*<text x="24" y="\d+" opacity="0"><\/text>\n?/gm, ''));
  }
  const skills = ['TypeScript', 'Python', 'Java', 'Next.js', 'Streamlit'], life = ['Soccer', 'Volleyball', 'Gym', 'Man United'];
  const chip = (arr, y, x0) => { let x = x0; return arr.map(s => { const w = s.length * 8.5 + 24, r = `<rect x="${x}" y="${y}" width="${w}" height="28" rx="14" fill="${t.chip}" stroke="${t.edge}" stroke-opacity=".5"/><text x="${x + w / 2}" y="${y + 19}" text-anchor="middle" ${M} font-size="13" fill="${t.chipInk}">${s}</text>`; x += w + 10; return r; }).join(''); };
  fs.writeFileSync(`world/about-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="214" viewBox="0 0 900 214" role="img" aria-label="About Issac Ip: CS and Economics at Northeastern, class of 2029, between NYC and Boston. Builds with TypeScript, Python, Java, Next.js and Streamlit. Plays soccer and volleyball, goes to the gym, watches Manchester United."><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient></defs><rect x="1.5" y="1.5" width="897" height="211" rx="16" fill="url(#bg)" stroke="${t.edge}" stroke-width="3"/>
<text x="28" y="44" ${F} font-size="22" font-weight="800" fill="${t.ink}">CS + Economics at Northeastern ('29)</text><text x="28" y="72" ${F} font-size="15" fill="${t.sub}">Based between NYC and Boston. I like building tools where software meets economics and finance.</text>
<text x="28" y="108" ${M} font-size="11" letter-spacing="2" fill="${t.sub}">BUILDS WITH</text>${chip(skills, 116, 28)}
<text x="28" y="164" ${M} font-size="11" letter-spacing="2" fill="${t.sub}">OFF THE CLOCK</text>${chip(life, 172, 28)}</svg>`);
}

// "Everywhere else" tiles
const tiles = [
  ['web', 'Portfolio', 'issac-ip.com', 'link', ['#e9e2f6', '#b7a7d8'], 'M-9-6h18v12h-18zM-5-2h10v4h-10z'],
  ['li', 'LinkedIn', 'issacip1', 'link', ['#e4f6e2', '#9ed59a'], 'M-8-8h4v16h-4zM-1-2h4v10h-4zM5-2h4v10h-4z'],
  ['dir', 'Dream It Real', 'Coach, Youth Council', 'role', ['#fff2d9', '#f0ca85'], 'M-9-5h18l-9 12z'],
  ['opp', 'The Opportunity Network', 'Fellow', 'role', ['#ffe9f1', '#f2aec8'], 'M0-9l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z'],
];
for (const n of ['dark', 'light']) {
  const t = T[n];
  for (const [id, title, sub, kind, face, glyph] of tiles) {
    fs.writeFileSync(`world/tile-${id}-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="216" height="92" viewBox="0 0 216 92" role="img" aria-label="${title}: ${sub}"><style>.bob{animation:bob 3s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-3px)}}</style><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.bg1}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${face[0]}"/><stop offset="1" stop-color="${face[1]}"/></linearGradient></defs>
<rect x="1.5" y="1.5" width="213" height="89" rx="14" fill="url(#bg)" stroke="${t.edge}" stroke-width="3"/>
<g transform="translate(40 46)"><g class="bob"><rect x="-24" y="-24" width="48" height="48" rx="10" fill="url(#f)" stroke="${t.edge}" stroke-width="2"/><path d="${glyph}" transform="scale(.9)" fill="#0e4155" fill-opacity=".75" fill-rule="evenodd"/></g></g>
<text x="76" y="${title.length > 14 ? 40 : 44}" ${F} font-size="${title.length > 14 ? 13 : 16}" font-weight="800" fill="${t.ink}">${title.length > 14 ? 'The Opportunity' : title}</text>
${title.length > 14 ? `<text x="76" y="56" ${F} font-size="13" font-weight="800" fill="${t.ink}">Network</text><text x="76" y="74" ${M} font-size="11" fill="${t.sub}">${sub}</text>` : `<text x="76" y="64" ${M} font-size="11" fill="${t.sub}">${sub.replace('Coach, Youth Council', 'Coach').replace(/^/, '')}</text>`}
${id === 'dir' ? `<text x="76" y="78" ${M} font-size="11" fill="${t.sub}">Youth Council</text>` : ''}</svg>`);
  }
}
