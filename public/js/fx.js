/* fx.js – Feiertags-Designs und Rabattpreise */
(function () {
  const PT = window.PT, DAY = 864e5;
  // Ostersonntag (Gaußsche Osterformel)
  const easter = (y) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1); };
  const md = (from, to) => (d) => { const x = (d.getMonth() + 1) * 100 + d.getDate(); return from <= to ? x >= from && x <= to : x >= from || x <= to; };
  const rel = (a, b) => (d) => { const n = Math.round((d - easter(d.getFullYear())) / DAY); return n >= a && n <= b; };
  const T = (key, name, icon, color, accent, greet, fall, flyer, auto) => ({ key, name, icon, color, accent, greet, fall, flyer, auto });
  const deer = (x, y, nose) => `<g transform="translate(${x} ${y})"><path d="M30 46l-12 22M40 47l-2 23M62 46l8 22M70 44l18 16" stroke="#8a5a32" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="50" cy="40" rx="27" ry="13" fill="#a86f3d"/><path d="M32 40L20 22" stroke="#a86f3d" stroke-width="12" stroke-linecap="round"/><ellipse cx="16" cy="20" rx="13" ry="9" fill="#a86f3d"/><path d="M20 12l4-12M23 5l9-3M17 12L12 1M14 6L5 4" stroke="#e8c99a" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="14" cy="17" r="2" fill="#2a1a0d"/><circle cx="4" cy="22" r="3.5" fill="${nose}"/></g>`;
  const SLEIGH = `<svg viewBox="0 0 390 110" style="display:block;width:var(--sw,clamp(220px,42vw,430px));height:auto"><path d="M70 45Q180 75 300 62" stroke="#f2c14e" stroke-width="2.5" fill="none"/>${deer(0, 14, "#ff2d2d")}${deer(82, 22, "#3b2412")}${deer(164, 16, "#3b2412")}
    <ellipse cx="352" cy="44" rx="21" ry="23" fill="#7a4a24"/><path d="M340 24q12-9 24 0" stroke="#f2c14e" stroke-width="3" fill="none"/>
    <path d="M304 72q-6-30 12-33q17-1 19 33z" fill="#d61f36"/><path d="M308 55l-18 8" stroke="#d61f36" stroke-width="9" stroke-linecap="round"/><circle cx="288" cy="64" r="5" fill="#222"/>
    <circle cx="315" cy="30" r="12" fill="#f6c7a5"/><path d="M302 32q0 26 15 23q14-2 11-22q-12 12-26-1z" fill="#fff"/><circle cx="310" cy="28" r="1.8" fill="#222"/><circle cx="304" cy="33" r="3" fill="#e8877a"/>
    <path d="M302 22q10-24 34-8l6 12l-13-6z" fill="#d61f36"/><rect x="300" y="18" width="30" height="7" rx="3.5" fill="#fff"/><circle cx="343" cy="28" r="5" fill="#fff"/>
    <path d="M272 56q10 14 40 12h44q18-2 20-22q14 28-6 46h-76q-24-4-22-36z" fill="#c8102e" stroke="#f2c14e" stroke-width="3"/>
    <path d="M300 92v10M352 92v10M262 92q-8 12 10 11h102q16-2 12-15" stroke="#f2c14e" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  const TREE = `<svg viewBox="0 0 200 260" width="1em" height="1.3em"><path d="M100 30L150 100H125L170 165H140L190 225H10L60 165H30L75 100H50Z" fill="#1f7a4d" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><rect x="85" y="225" width="30" height="30" fill="#7a4a24"/><path d="M100 4l8 17 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z" fill="#f2c14e"/><path d="M68 98q35 25 66 2M48 162q55 34 106 2M30 218q70 30 142-3" stroke="#f2c14e" stroke-width="4" fill="none"/><g fill="#e0243a"><circle cx="90" cy="80" r="8"/><circle cx="120" cy="135" r="9"/><circle cx="72" cy="145" r="8"/><circle cx="140" cy="200" r="10"/><circle cx="70" cy="205" r="9"/></g></svg>`;
  PT.ART = { tree: TREE, sleigh: SLEIGH };
  // Eigene Elemente aus dem Designer (Position und Größe in % der Fensterbreite/-höhe)
  PT.decorNode = (d) => {
    const n = document.createElement("span");
    n.className = "decor " + (["float", "swing", "pulse"].includes(d.a) ? d.a : "");
    n.style.cssText = `left:${Number(d.x) || 0}%;top:${Number(d.y) || 0}%;font-size:${Number(d.s) || 5}vw`;
    if (Object.hasOwn(PT.ART, d.e)) n.innerHTML = PT.ART[d.e]; else n.textContent = String(d.e).slice(0, 40);
    return n;
  };
  const isPreview = new URLSearchParams(location.search).has("designer");
  PT.THEMES = [
    T("xmas", "Weihnachten", "🎄", "#0d3b2e", "#c8102e", "Frohe Weihnachten", "❄", SLEIGH, md(1201, 1226)),
    T("newyear", "Silvester", "🎆", "#0b0f2e", "#b8860b", "Guten Rutsch", "✨", "🚀✨🎆", md(1227, 102)),
    T("karneval", "Karneval", "🎭", "#4a1570", "#d6336c", "Alaaf und Helau", "🎊", "🤡🎺🥁", rel(-52, -47)),
    T("valentin", "Valentinstag", "💘", "#5c0f2b", "#e0245e", "Alles Liebe zum Valentinstag", "💗", "🏹💘", md(210, 214)),
    T("easter", "Ostern", "🐣", "#2f5d3a", "#d9730d", "Frohe Ostern", "🌸", "🥚🥚🐇", rel(-14, 1)),
    T("unity", "Tag der Deutschen Einheit", "🇩🇪", "#151515", "#c00000", "Schönen Tag der Deutschen Einheit", "🎊", "🕊️🕊️", md(1001, 1003)),
    T("halloween", "Halloween", "🎃", "#1d102e", "#e8590c", "Süßes oder Saures", "🍂", "🦇 🧹🧙 🦇", md(1015, 1031))
  ];
  const parse = (k) => { try { return JSON.parse(PT.state.settings[k] || "[]"); } catch { return []; } };
  const today = () => new Date(new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" }) + "T00:00");

  function activeTheme() {
    const forced = PT.THEMES.find((t) => t.key === new URLSearchParams(location.search).get("theme"));
    if (forced) return forced;
    const cfg = parse("themes"), now = today(), iso = now.toLocaleDateString("sv-SE");
    const all = [...PT.THEMES, ...cfg.filter((t) => t.custom).map((t) => ({ ...t, accent: t.color, greet: t.name, fall: t.icon, flyer: "🛷" + t.icon }))];
    const get = (t) => cfg.find((c) => c.key === t.key) || {};
    const inRange = (c) => c.mode === "range" && (c.from || c.to) && (!c.from || iso >= c.from) && (!c.to || iso <= c.to);
    return all.find((t) => get(t).mode === "on") || all.find((t) => inRange(get(t))) || all.find((t) => t.auto && (get(t).mode || "auto") === "auto" && t.auto(now));
  }

  PT.discountFor = (ev) => {
    const iso = today().toLocaleDateString("sv-SE");
    return parse("discounts").filter((d) => d.on && d.percent > 0 && (!d.eventId || d.eventId === ev.id) && (!d.from || iso >= d.from) && (!d.to || iso <= d.to))
      .sort((a, b) => b.percent - a.percent)[0];
  };
  for (const name of ["unitPrice", "minPrice"]) {
    const orig = PT[name];
    PT[name] = (ev, code) => { const p = orig(ev, code), d = PT.discountFor(ev); return d ? Math.round(p * (100 - Math.min(100, d.percent))) / 100 : p; };
  }

  let shown = "";
  function decorate() {
    const t = activeTheme(), root = document.documentElement, hero = document.querySelector(".hero");
    const sig = t ? t.key + t.color : "";
    const set = (k, v) => (v ? root.style.setProperty(k, v) : root.style.removeProperty(k));
    set("--navy", t && `color-mix(in srgb, ${t.color} 70%, #000)`);
    set("--navy2", t && t.color);
    set("--navy3", t && `color-mix(in srgb, ${t.color} 75%, ${t.accent})`);
    if (t) { set("--accent", t.accent); document.querySelector("#heroPill").textContent = `${t.icon} ${t.greet}`; const wm = document.querySelector("#heroWm"); const art = PT.ART[t.key === "xmas" ? "tree" : t.key]; if (art) wm.innerHTML = art; else wm.textContent = t.icon; }

    // Rabatt-Hinweis mit Begründung
    let box = document.querySelector("#dealBox");
    if (!box && hero) { box = document.createElement("div"); box.id = "dealBox"; hero.after(box); }
    if (box) {
      box.replaceChildren(...parse("discounts").filter((d) => PT.state.events.some((e) => PT.discountFor(e)?.id === d.id)).map((d) => {
        const el = document.createElement("div"), ev = PT.state.events.find((e) => e.id === d.eventId);
        el.className = "deal"; el.textContent = `−${d.percent} % ${d.reason}${ev ? " für " + ev.title : ""}`; return el;
      }));
    }

    document.querySelectorAll("body > .decor").forEach((e) => e.remove());
    if (!isPreview) parse("decor").filter((d) => !d.t || d.t === t?.key).forEach((d) => document.body.append(PT.decorNode(d)));

    document.body.dataset.theme = t?.key || "";
    if (sig === shown) return;
    shown = sig;
    document.querySelectorAll(".fx").forEach((e) => e.remove());
    document.body.classList.toggle("themed", !!t);
    set("--deko", t && `"${t.icon}"`);
    if (!t || !hero) return;
    const add = (parent, cls, html = "", style = "") => { const e = document.createElement("span"); e.className = "fx " + cls; e.innerHTML = html; e.style.cssText = style; e.setAttribute("aria-hidden", "true"); parent.append(e); return e; };
    const safe = (v) => String(v).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    // Lichterkette über die ganze Breite, fest unter der Kopfzeile
    add(document.body, "lights", "<i></i>".repeat(48));
    add(hero, "hills");
    add(hero, "flyer", PT.FLY?.[t.key] || (t.flyer === SLEIGH ? SLEIGH : safe(t.flyer)));
    // Schnee bzw. Konfetti über die ganze Seite
    for (let i = 0; i < 34; i++) add(document.body, "flake", safe(t.fall), `left:${(i * 29.7) % 100}%;animation-duration:${9 + (i % 7) * 1.8}s;animation-delay:-${(i * 1.7) % 17}s;font-size:${11 + (i % 5) * 4}px`);
  }
  const apply = PT.applySettings;
  PT.applySettings = () => { apply(); decorate(); };
  // Nach jedem Neuaufbau der Eventliste die Hinweise aktualisieren
  const render = PT.renderShop;
  PT.renderShop = (...a) => { render(...a); if (PT.state.loaded) decorate(); };
})();
