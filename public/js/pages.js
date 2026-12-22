/* pages.js – Wartungsseite und Infoseiten (Kontakt, Impressum, Datenschutz) */
(function () {
  const PT = window.PT;
  const { esc, $ } = PT;

  /* Leerzeile = neuer Absatz, "## " am Zeilenanfang = Zwischenüberschrift */
  const richText = (text) => String(text).split(/\n\s*\n/).map((block) => {
    const lines = block.trim().split("\n");
    const head = lines[0].startsWith("## ") ? `<h2>${esc(lines.shift().slice(3))}</h2>` : "";
    return head + (lines.length ? `<p>${lines.map(esc).join("<br>")}</p>` : "");
  }).join("");

  const empty = `<p class="muted">Diese Angaben sind noch nicht hinterlegt. Bitte schau später noch einmal vorbei.</p>`;

  function contactBody(s) {
    const rows = [
      ["✉️", "E-Mail", s.contactEmail, s.contactEmail && `<a href="mailto:${esc(s.contactEmail)}">${esc(s.contactEmail)}</a>`],
      ["📞", "Telefon", s.contactPhone, s.contactPhone && `<a href="tel:${esc(s.contactPhone.replace(/[^+\d]/g, ""))}">${esc(s.contactPhone)}</a>`],
      ["📍", "Anschrift", s.contactAddress, esc(s.contactAddress).replace(/\n/g, "<br>")],
      ["🕒", "Erreichbarkeit", s.contactHours, esc(s.contactHours).replace(/\n/g, "<br>")]
    ].filter((r) => r[2]);
    return rows.length ? `<dl class="contact-list">${rows.map(([ic, label, , html]) => `<div><span aria-hidden="true">${ic}</span><dt>${label}</dt><dd>${html}</dd></div>`).join("")}</dl>` : empty;
  }

  function legalBody(text, url) {
    const link = url ? `<p><a class="btn secondary" href="${esc(url)}" target="_blank" rel="noopener">Externe Fassung öffnen</a></p>` : "";
    return text ? richText(text) + link : link || empty;
  }

  PT.renderInfo = (name) => {
    const s = PT.state.settings;
    const root = $("#infoRoot");
    if (!PT.state.loaded) { root.innerHTML = `<div class="skeleton" style="height:240px"></div>`; return; }
    const [title, body] = {
      kontakt: ["Kontakt", () => contactBody(s)],
      impressum: ["Impressum", () => legalBody(s.imprintText, s.imprintUrl)],
      datenschutz: ["Datenschutz", () => legalBody(s.privacyText, s.privacyUrl)]
    }[name];
    root.innerHTML = `<article class="info-page"><header><h1>${title}</h1></header><div class="info-body">${body()}</div>
      <p class="info-back"><a class="btn secondary" href="#/">Zur Startseite</a></p></article>`;
  };

  let timer;
  PT.renderMaintenance = () => {
    const s = PT.state.settings;
    $("#view-wartung").innerHTML = `<div class="wrap narrow"><div class="pause-ticket">
      <div class="pause-main"><h1>${esc(s.maintenanceTitle)}</h1><p>${esc(s.maintenanceText)}</p>
        ${s.maintenanceUntil ? `<p class="pause-until">Voraussichtlich zurück: <b>${esc(s.maintenanceUntil)}</b></p>` : ""}
        <div class="pause-actions"><button class="btn primary" data-act="maint-check">Erneut prüfen</button><a class="btn ghost" href="#/kontakt">Kontakt</a></div></div>
      <div class="pause-side" aria-hidden="true"><span class="pause-icon">🛠️</span><span>Gleich wieder da</span></div>
    </div></div>`;
    /* Jede Minute nachsehen, ob der Shop wieder offen ist */
    clearInterval(timer);
    timer = setInterval(() => { if (PT.inMaintenance()) PT.loadShop(true); else clearInterval(timer); }, 60000);
  };

  PT.actions["maint-check"] = async () => {
    await PT.loadShop(true);
    if (PT.inMaintenance()) PT.toast("Die Wartung läuft noch.");
  };
})();
