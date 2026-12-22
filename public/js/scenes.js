/* scenes.js – gezeichnete Szenen für weitere Feiertage */
(function () {
  const PT = window.PT;
  const svg = (body, vb = "0 0 200 220", w = "1.2em") => `<svg viewBox="${vb}" style="display:block;width:var(--sw,${w});height:auto">${body}</svg>`;
  const rg = (id, a, b) => `<radialGradient id="${id}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${rg("sPum", "#ffb04a", "#a63d00")}${rg("sEgg1", "#9fe0ff", "#1c6fb0")}${rg("sEgg2", "#ffc1dd", "#c02f73")}${rg("sEgg3", "#fff3a6", "#d18f00")}${rg("sRed", "#ff8aa0", "#8d0327")}${rg("sFur", "#fffaf2", "#bfa58a")}</defs></svg>`);
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const pumpkin = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3-30q2-14 14-16l3 6q-9 3-8 12z" fill="#3f6b22"/>${[-22, 22, -11, 11, 0].map((o) => `<ellipse cx="${o}" rx="22" ry="31" fill="url(#sPum)" stroke="#8a3300"/>`).join("")}<path class="twinkle" d="M-20-8l9-10 6 12zM20-8l-9-10-6 12zM-24 8q24 26 48 0l-8 4-6-5-8 8-9-8-8 6z" fill="#ffe36b"/></g>`;
  const egg = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-32C16-32 26-6 26 8C26 26 14 34 0 34S-26 26-26 8C-26-6-16-32 0-32Z" fill="url(#${g})"/><path d="M-24-2l8 7 8-7 8 7 8-7 8 7 8-7M-24 16q24 10 48 0" stroke="#fff" stroke-width="3" fill="none"/></g>`;
  const bunny = `<ellipse cx="62" cy="62" rx="34" ry="26" fill="url(#sFur)"/><circle cx="30" cy="40" r="20" fill="url(#sFur)"/><path d="M26 24Q8-6 20 0q14 8 14 24M38 24Q40-8 50 2q4 12-6 26" fill="url(#sFur)" stroke="#d9a7a0" stroke-width="3"/><circle cx="22" cy="37" r="3" fill="#222"/><circle cx="11" cy="45" r="3" fill="#d9707a"/><circle cx="96" cy="58" r="10" fill="#fff"/><path d="M40 82h20M68 86h24" stroke="#bfa58a" stroke-width="8" stroke-linecap="round"/>`;
  const burst = (x, y, c, d) => `<g class="burst" style="transform-origin:${x}px ${y}px;animation-delay:-${d}s" stroke="${c}" stroke-width="3" stroke-linecap="round">${many(16, (i) => { const a = i / 16 * 6.283, p = (r) => `${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; return `<path d="M${p(14)}L${p(i % 2 ? 34 : 46)}"/>`; })}</g>`;
  const heart = (x, y, s) => `<path class="twinkle" transform="translate(${x} ${y}) scale(${s})" d="M0 30C-60-10-28-52 0-22C28-52 60-10 0 30Z" fill="url(#sRed)"/>`;
  const bat = `<path class="flap" d="M50 20q-6-12-12-2Q20 2 0 14q14 2 14 18q12-10 20 2q8-8 16 6q8-14 16-6q8-12 20-2q0-16 14-18Q80 2 62 18q-6-10-12 2z" fill="#140a22"/>`;

  Object.assign(PT.ART, {
    halloween: svg(`<circle cx="120" cy="60" r="46" fill="#ffe7a8"/><g fill="#e8d08a"><circle cx="105" cy="48" r="9"/><circle cx="136" cy="72" r="6"/></g><path d="M20 215q14-70 4-130l12 40 22-30-14 44 30-14-34 34 4 56z" fill="#0d0716"/>${pumpkin(75, 180, 1)}${pumpkin(140, 188, .8)}${pumpkin(178, 196, .55)}`),
    easter: svg(`<path d="M0 220q50-90 110-40t90-10v50z" fill="#5fae4e"/><g transform="translate(70 70)">${bunny}</g>${egg(45, 178, 1, "sEgg1")}${egg(100, 190, .8, "sEgg2")}${egg(150, 180, .95, "sEgg3")}${many(22, (i) => `<path d="M${i * 9 + 3} 220l-3-18 6 12 5-20 1 26z" fill="#3f8a34"/>`)}`),
    newyear: svg(`${burst(55, 55, "#ffd54a", 0)}${burst(145, 40, "#ff5d8f", .7)}${burst(110, 120, "#5ee6ff", 1.3)}<path d="M0 220v-40h20v-25h25v40h18v-60h12l8-14 8 14h12v70h22v-45h30v30h20v-20h25v50z" fill="#05081a"/>${many(18, (i) => `<rect x="${8 + i * 11}" y="${196 + (i % 3) * 6}" width="4" height="5" fill="#ffd76a"/>`)}`),
    valentin: svg(`${heart(100, 110, 1.5)}${heart(45, 60, .6)}${heart(160, 55, .8)}${heart(155, 180, .5)}<path d="M20 190L185 65M185 65l-22 3M185 65l-5 21" stroke="#f2c14e" stroke-width="6" fill="none" stroke-linecap="round"/>`),
    karneval: svg(`<path d="M20 95q80-50 160 0q-10 60-55 55q-15-2-25-22q-10 20-25 22Q30 155 20 95Z" fill="#7b2cbf" stroke="#f2c14e" stroke-width="5"/><ellipse cx="65" cy="100" rx="18" ry="11" fill="#1a0b2e"/><ellipse cx="135" cy="100" rx="18" ry="11" fill="#1a0b2e"/><path d="M100 75Q70 0 40 30M100 75q0-80 30-55M100 75q40-70 70-35" stroke="#ff4d8d" stroke-width="10" fill="none" stroke-linecap="round"/>${many(30, (i) => `<rect x="${(i * 37) % 195}" y="${160 + (i * 17) % 55}" width="7" height="11" transform="rotate(${i * 40} ${(i * 37) % 195} ${160 + (i * 17) % 55})" fill="${["#ffd54a", "#ff4d8d", "#4fd38a", "#60a5fa"][i % 4]}"/>`)}`),
    unity: svg(`<path d="M25 215V15" stroke="#cfd6e4" stroke-width="7" stroke-linecap="round"/>${["#111", "#d00", "#fc0"].map((c, i) => `<path d="M28 ${22 + i * 30}q40-18 80 0t80 0v30q-40 18-80 0t-80 0z" fill="${c}"/>`).join("")}`)
  });
  PT.FLY = {
    halloween: svg(`<g>${bat}</g><g transform="translate(120 30) scale(.7)">${bat}</g><g transform="translate(215 0) scale(.85)">${bat}</g>`, "0 0 310 70", "300px"),
    easter: svg(`<g class="hop">${bunny}</g>`, "0 -10 120 105", "120px"),
    newyear: svg(`<path d="M0 30l40-16h60v32H40z" fill="#d61f36"/><path d="M0 30l40-16v32z" fill="#f2c14e"/><path class="twinkle" d="M100 20l60-8-35 18 35 18-60-8z" fill="#ffb300"/>`, "0 0 170 60", "150px")
  };
  const sky = { halloween: ["#12061f", "#4a1a5c", "#c2540f"], easter: ["#4f9fd8", "#9ed3ee", "#dff3d0"], newyear: ["#03051a", "#111a4a", "#3b2a63"], valentin: ["#3d0718", "#8d1240", "#d9467a"], karneval: ["#2b0b52", "#6b1f8f", "#c2327a"], unity: ["#0c0c10", "#22222c", "#5a4a20"] };
  const css = Object.entries(sky).map(([k, [a, b, c]]) => `body[data-theme="${k}"] .hero{background:linear-gradient(${a},${b} 65%,${c})}body[data-theme="${k}"]{background:linear-gradient(${a},${b} 55%,${c}) fixed}body[data-theme="${k}"] #eventsSection :is(h2,p){color:#fff}`).join("")
    + `body[data-theme="easter"] .hero :is(h1,p,.eyebrow){color:#12321b}body[data-theme="easter"] #eventsSection :is(h2,p){color:#0f2b3d}.burst{animation:burst 2s ease-out infinite}@keyframes burst{0%{scale:.1;opacity:1}100%{scale:1.2;opacity:0}}.flap{animation:flap .25s ease-in-out infinite alternate;transform-origin:50px 20px}@keyframes flap{to{scale:1 .55}}.hop{animation:hop .7s ease-in-out infinite alternate}@keyframes hop{to{translate:0 -10px}}@media (prefers-reduced-motion:reduce){.burst,.flap,.hop{animation:none}}`;
  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);
})();
