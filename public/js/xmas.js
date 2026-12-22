/* xmas.js – realistischere Weihnachtsdekoration */
(function () {
  const PT = window.PT;
  let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const P = (n) => n.toFixed(1);
  // Tanne aus vielen einzelnen Nadelzweigen (unten dunkel, oben Licht und Schnee)
  let needles = "";
  for (let y = 34; y < 232; y += 3.2) {
    const tier = ((y - 34) % 33) / 33, w = (y - 30) * 0.4 * (0.7 + tier * 0.45);
    for (let i = 0; i < 16; i++) {
      const x = 100 + (r() * 2 - 1) * w, side = x < 100 ? -1 : 1;
      const c = ["#0d3b22", "#14532d", "#1d6b3a", "#2a7d46"][Math.floor(r() * 4)];
      needles += `<path d="M${P(x)} ${P(y)}q${P(side * 7)} ${P(1 + r() * 3)} ${P(side * (10 + r() * 7))} ${P(6 + r() * 5)}" stroke="${c}" stroke-width="${P(2 + r() * 2)}" stroke-linecap="round" fill="none"/>`;
      if (tier > 0.9 && r() > 0.6) needles += `<circle cx="${P(x)}" cy="${P(y)}" r="${P(1 + r() * 2.2)}" fill="#f4f9ff" opacity=".9"/>`;
    }
  }
  const ball = (x, y, g) => `<circle cx="${x}" cy="${y}" r="8" fill="url(#${g})"/><rect x="${x - 2}" y="${y - 11}" width="4" height="4" fill="#c9a24a"/>`;
  let bulbs = "";
  for (let i = 0; i < 38; i++) { const y = 55 + r() * 170, x = 100 + (r() * 2 - 1) * (y - 30) * 0.38; bulbs += `<circle cx="${P(x)}" cy="${P(y)}" r="7" fill="url(#gGlow)" class="twinkle" style="animation-delay:-${P(r() * 3)}s"/>`; }
  PT.ART.tree = `<svg viewBox="0 0 200 260" width="1em" height="1.3em"><ellipse cx="100" cy="250" rx="80" ry="9" fill="#eef5ff"/><rect x="90" y="222" width="20" height="28" fill="#4a2c17"/>${needles}
    ${ball(78, 105, "gRed")}${ball(122, 130, "gGold")}${ball(70, 160, "gGold")}${ball(112, 182, "gRed")}${ball(52, 204, "gRed")}${ball(146, 206, "gGold")}${ball(98, 76, "gGold")}${bulbs}
    <path d="M100 6l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z" fill="url(#gGold)"/><circle cx="100" cy="30" r="24" fill="url(#gGlow)" opacity=".7"/></svg>`;

  // Gemeinsame Farbverläufe für Baum und Schlitten
  const grad = (id, a, b) => `<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${grad("gRed", "#ff8a8a", "#7a0312")}${grad("gGold", "#fff2b0", "#a8720c")}${grad("gFur", "#c99563", "#5e3718")}<radialGradient id="gGlow"><stop offset="0" stop-color="#fffbe6"/><stop offset=".25" stop-color="#ffd56a"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient></defs></svg>`);

  // Schnee in mehreren Tiefen mit Wind
  const cv = document.createElement("canvas"); cv.id = "snow"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv);
  const dot = document.createElement("canvas"); dot.width = dot.height = 32;
  const d = dot.getContext("2d"), g = d.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "#fff"); g.addColorStop(0.45, "rgba(255,255,255,.95)"); g.addColorStop(0.7, "rgba(150,180,215,.4)"); g.addColorStop(1, "rgba(150,180,215,0)");
  d.fillStyle = g; d.fillRect(0, 0, 32, 32);
  const flakes = Array.from({ length: innerWidth < 700 ? 90 : 220 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() ** 2 }));
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  function draw(t) {
    requestAnimationFrame(draw);
    if (document.body.dataset.theme !== "xmas" || calm.matches) { cv.hidden = true; return; }
    cv.hidden = false;
    if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight; }
    const c = cv.getContext("2d"); c.clearRect(0, 0, cv.width, cv.height);
    for (const f of flakes) {
      f.y = (f.y + 0.0006 + f.z * 0.0022) % 1;
      f.x = (f.x + Math.sin(t / 1900 + f.y * 9) * 0.0003 + 0.00015 + 1) % 1;
      const s = 3 + f.z * 13; c.globalAlpha = 0.55 + f.z * 0.45;
      c.drawImage(dot, f.x * cv.width, f.y * cv.height, s, s);
    }
  }
  requestAnimationFrame(draw);
})();
