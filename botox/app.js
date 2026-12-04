/* ====== CONFIGURACIÓN DE LA CLÍNICA ======
   Rellena estos datos y aparecerán los botones de contacto.
   phone: con prefijo internacional, p. ej. "+34600111222"
   whatsapp: solo números con prefijo, p. ej. "34600111222"            */
const CLINIC = { name: "", phone: "", whatsapp: "" };

/* Fotos reales de antes/después (con consentimiento del paciente).
   Si añades fotos aquí, se muestran ADEMÁS de las ilustraciones.
   Ejemplo: { before: "img/caso1-antes.jpg", after: "img/caso1-despues.jpg", title: {es:"Entrecejo", en:"Frown lines"} } */
const REAL_CASES = [];

/* Fotos de ambiente (Unsplash, licencia libre). */
const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;
const PHOTOS = {
  hero: U("photo-1785861485926-93a13556d656"),      // inyección en la frente
  botox: U("photo-1611451444023-7fe9d86fe1d0"),     // retrato
  fillers: U("photo-1785861084191-3600dfc2a6d6"),   // relleno de mentón
  consult: U("photo-1785861001619-b263ebd4e615"),   // consulta
  mirror: U("photo-1785860855601-58107d722164")     // espejo
};

const LANGS = ["en", "es", "uk", "pl"];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
const careState = () => { try { return JSON.parse(store.get("care") || "{}"); } catch (e) { return {}; } };
const TABS = [
  ["home", "rose", '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
  ["botox", "rose", '<path d="m14 4 6 6M17 7l-9.5 9.5M9 12l3 3M4 20l3.5-3.5M12 6l6 6"/>'],
  ["fillers", "lav", '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>'],
  ["gallery", "gold", '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M12 4v16"/><path d="m6.5 12 1.5-1.5M16 12l1.5-1.5"/>'],
  ["care", "sage", '<path d="M12 21s-7-4.5-9-9.5C1.6 7.8 4 4.5 7.5 4.5c2 0 3.4 1 4.5 2.5 1.1-1.5 2.5-2.5 4.5-2.5 3.5 0 5.9 3.3 4.5 7C19 16.5 12 21 12 21z"/>']
];
const ICON = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const CARD_COLORS = { botox: "rose", fillers: "lav", gallery: "gold", care: "sage" };

let lang = store.get("lang") || (navigator.languages || [navigator.language]).map(l => (l || "").slice(0, 2)).find(l => LANGS.includes(l)) || "en";
if (lang === "ru") lang = "uk";
let tab = (location.hash || "").slice(1);
if (!TABS.some(t => t[0] === tab)) tab = "home";

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const T = () => window.I18N[lang];
const get = (o, path) => path.split(".").reduce((a, k) => a && a[k], o);
const list = (arr, cls = "check") => `<ul class="${cls}">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;

/* ---------- Ilustraciones antes / después (SVG) ---------- */
function skinDefs(id) {
  return `<defs>
    <radialGradient id="sk${id}" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#f6dccb"/><stop offset=".7" stop-color="#eac3ab"/><stop offset="1" stop-color="#d9a98d"/></radialGradient>
    <linearGradient id="lp${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf7b7f"/><stop offset="1" stop-color="#b25b63"/></linearGradient>
    <radialGradient id="gl${id}" cx="50%" cy="40%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>`;
}
function illustration(kind, after) {
  const id = kind + (after ? "A" : "B");
  const w = after ? 0.1 : 0.55; // intensidad de las arrugas
  const line = `fill="none" stroke="#a86d55" stroke-linecap="round" stroke-opacity="${w}"`;
  let body = "";
  if (kind === "forehead") {
    body = `<rect width="400" height="300" fill="url(#sk${id})"/>
      <path d="M0 0h400v52C330 30 70 30 0 52z" fill="#5a3b2e"/>
      <path d="M0 52C70 30 330 30 400 52" fill="none" stroke="#3f2820" stroke-width="2" opacity=".4"/>
      <g ${line} stroke-width="2.6">
        <path d="M70 92q130-26 260 0"/><path d="M58 122q142-30 284 0"/><path d="M76 150q124-22 248 0"/>
      </g>
      <g ${line} stroke-width="2.4"><path d="M188 172q-4 20 0 40"/><path d="M212 172q4 20 0 40"/></g>
      <path d="M70 ${after ? 206 : 214}q55-${after ? 30 : 22} 110-4" fill="none" stroke="#4a3027" stroke-width="9" stroke-linecap="round"/>
      <path d="M330 ${after ? 206 : 214}q-55-${after ? 30 : 22}-110-4" fill="none" stroke="#4a3027" stroke-width="9" stroke-linecap="round"/>
      <path d="M86 262q40 18 82 0M232 262q42 18 82 0" fill="none" stroke="#4a3027" stroke-width="3.2" stroke-linecap="round"/>
      <g stroke="#4a3027" stroke-width="2" stroke-linecap="round"><path d="M100 268l-4 8M126 272v9M152 268l4 8M246 268l-4 8M272 272v9M298 268l4 8"/></g>
      <ellipse cx="200" cy="120" rx="140" ry="70" fill="url(#gl${id})" opacity="${after ? 0.9 : 0.35}"/>`;
  } else if (kind === "eyes") {
    body = `<rect width="400" height="300" fill="url(#sk${id})"/>
      <path d="M60 120q90-52 190-8" fill="none" stroke="#4a3027" stroke-width="10" stroke-linecap="round"/>
      <path d="M70 175q85-60 180 0q-90 52-180 0z" fill="#fff" stroke="#4a3027" stroke-width="2.5"/>
      <circle cx="160" cy="172" r="27" fill="#5f7d6e"/><circle cx="160" cy="172" r="12" fill="#1f1a1c"/><circle cx="168" cy="164" r="5" fill="#fff"/>
      <path d="M70 175q85-60 180 0" fill="none" stroke="#2b1f22" stroke-width="5" stroke-linecap="round"/>
      <g ${line} stroke-width="2.4">
        <path d="M268 160q40-10 74-34"/><path d="M272 176q44 0 86-10"/><path d="M270 192q40 10 80 30"/><path d="M262 206q30 22 52 50"/>
      </g>
      <g ${line} stroke-width="1.8"><path d="M110 214q50 18 110 2"/><path d="M120 230q46 12 92 0"/></g>
      <ellipse cx="300" cy="180" rx="90" ry="70" fill="url(#gl${id})" opacity="${after ? 0.9 : 0.3}"/>`;
  } else {
    const u = after ? 18 : 8, l = after ? 34 : 22; // grosor labio superior / inferior
    body = `<rect width="400" height="300" fill="url(#sk${id})"/>
      <path d="M90 150q40-${u + 18} 80-${u + 8}q30 -6 30 6q0-12 30-6q40-2 80 ${u + 8}q-55 8-110 4q-55 4-110-4z" transform="translate(0 ${-u + 18})" fill="url(#lp${id})"/>
      <path d="M90 150q110 ${l * 2.2} 220 0q-110 14-220 0z" fill="url(#lp${id})"/>
      <path d="M90 150q110 10 220 0" fill="none" stroke="#7d3a43" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="200" cy="${158 + l * 0.6}" rx="${50 + l}" ry="${4 + l * 0.18}" fill="#fff" opacity="${after ? 0.45 : 0.15}"/>
      <g fill="none" stroke="#7d3a43" stroke-linecap="round" stroke-opacity="${after ? 0.08 : 0.45}" stroke-width="1.6">
        <path d="M150 156v${l}"/><path d="M170 158v${l + 4}"/><path d="M200 160v${l + 6}"/><path d="M230 158v${l + 4}"/><path d="M250 156v${l}"/>
        <path d="M160 ${142 - u}v12"/><path d="M240 ${142 - u}v12"/>
      </g>
      <g ${line} stroke-width="2"><path d="M80 146q-14 20-6 46"/><path d="M320 146q14 20 6 46"/><path d="M150 ${118 - u}v-26M250 ${118 - u}v-26"/></g>`;
  }
  return `<svg viewBox="0 0 400 300" class="${after ? "after" : "before"}" aria-hidden="true">${skinDefs(id)}${body}</svg>`;
}

function slider(beforeHTML, afterHTML, t, title, sub, label) {
  return `<figure class="ba" style="margin:0 0 16px">
    <div class="stage">
      ${beforeHTML}${afterHTML}
      <div class="handle"></div>
      <span class="tag l">${esc(t.before)}</span><span class="tag r">${esc(t.after)}</span>
      <input type="range" min="0" max="100" value="50" aria-label="${esc(label)}">
    </div>
    <figcaption class="cap"><h3>${esc(title)}</h3>${sub ? `<p>${esc(sub)}</p>` : ""}</figcaption>
  </figure>`;
}

/* ---------- Vistas ---------- */
function viewHome(t) {
  const h = t.home;
  return `
  <div class="hero"><img src="${PHOTOS.hero}" alt="" loading="eager">
    <div class="txt"><p class="kicker">${esc(h.kicker)}</p><h1>${esc(h.title)}</h1><p class="lead">${esc(h.lead)}</p></div></div>
  <div class="cards">${h.cards.map(c => {
    const ic = TABS.find(x => x[0] === c.tab)[2];
    return `<button class="card c-${CARD_COLORS[c.tab]}" data-go="${c.tab}"><span class="dot">${ICON(ic)}</span><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p></button>`;
  }).join("")}</div>
  <h2>${esc(h.compareTitle)}</h2>
  <table class="compare"><thead><tr>${h.compareRows[0].map(c => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
  <tbody>${h.compareRows.slice(1).map(r => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table>
  ${contact(t)}`;
}

function head(s, img) {
  return `<div class="pagehead"><div><p class="kicker">${esc(s.kicker)}</p><h1>${esc(s.title)}</h1></div><img class="ph" src="${img}" alt="" loading="lazy"></div>
  <p class="lead">${esc(s.lead)}</p>
  <div class="facts">${s.facts.map(f => `<div class="fact"><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join("")}</div>`;
}
const areas = a => `<div class="areas">${a.map(x => `<div class="area"><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></div>`).join("")}</div>`;

function viewBotox(t) {
  const b = t.botox;
  return `${head(b, PHOTOS.botox)}
  <h2>${esc(b.areasTitle)}</h2>${areas(b.areas)}
  <h2>${esc(b.stepsTitle)}</h2><div class="panel"><ol class="steps">${b.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>
  <div class="split">
    <div><h2>${esc(b.beforeTitle)}</h2><div class="panel">${list(b.before)}</div></div>
    <div><h2>${esc(b.afterTitle)}</h2><div class="panel">${list(b.after)}</div></div>
  </div>
  <h2>${esc(b.sideTitle)}</h2><div class="panel">${list(b.side, "check dot")}</div>
  <h2>${esc(b.avoidTitle)}</h2><div class="panel">${list(b.avoid, "check dot")}</div>
  ${contact(t)}`;
}

function viewFillers(t) {
  const f = t.fillers, max = Math.max(...f.dur.map(d => d[1]));
  return `${head(f, PHOTOS.fillers)}
  <h2>${esc(f.areasTitle)}</h2>${areas(f.areas)}
  <h2>${esc(f.durTitle)}</h2>
  <div class="panel" style="padding:18px"><div class="bars">${f.dur.map(d =>
    `<div class="bar"><span>${esc(d[0])}</span><div class="track"><div class="fill" style="width:${(d[1] / max) * 100}%"></div></div><b>${d[1]}</b></div>`).join("")}</div>
    <p class="unit">${esc(f.durUnit)}</p></div>
  <h2>${esc(f.afterTitle)}</h2><div class="panel">${list(f.after)}</div>
  <div class="alert" style="margin-top:24px" role="note"><h3>${ICON('<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.01"/>')}${esc(f.urgentTitle)}</h3>
    <ul>${f.urgent.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p>${esc(f.urgentNote)}</p></div>
  ${contact(t)}`;
}

function viewGallery(t) {
  const g = t.gallery;
  const real = REAL_CASES.map((c, i) => slider(
    `<img class="before" src="${c.before}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`,
    `<img class="after" src="${c.after}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`,
    g, (c.title && (c.title[lang] || c.title.en)) || "#" + (i + 1), "", g.before + " / " + g.after)).join("");
  return `<p class="kicker">${esc(g.kicker)}</p><h1>${esc(g.title)}</h1><p class="lead">${esc(g.lead)}</p>
  ${real}
  <p class="illus">${esc(g.illus)}</p>
  ${g.cases.map(c => slider(illustration(c.k, false), illustration(c.k, true), g, c.t, c.s, g.before + " / " + g.after)).join("")}
  <h2>${esc(g.timelineTitle)}</h2>
  <ol class="timeline">${g.timeline.map(x => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join("")}</ol>
  <div class="photoblock"><h2>${esc(g.photosTitle)}</h2>
  <div class="photos"><img src="${PHOTOS.consult}" alt="" loading="lazy"><img src="${PHOTOS.mirror}" alt="" loading="lazy"><img src="${PHOTOS.fillers}" alt="" loading="lazy"></div></div>
  ${contact(t)}`;
}

function viewCare(t) {
  const c = t.care;
  const st = careState();
  const kind = st.kind || "botox";
  const date = st.date || new Date().toISOString().slice(0, 10);
  return `<p class="kicker">${esc(c.kicker)}</p><h1>${esc(c.title)}</h1><p class="lead">${esc(c.lead)}</p>
  <div class="form">
    <label>${esc(c.treatment)}
      <div class="seg" role="group">
        <button type="button" data-kind="botox" aria-pressed="${kind === "botox"}">${esc(t.nav.botox)}</button>
        <button type="button" data-kind="filler" aria-pressed="${kind === "filler"}">${esc(t.nav.fillers)}</button>
      </div></label>
    <label for="cdate">${esc(c.date)}<input id="cdate" type="date" value="${date}"></label>
  </div>
  <div class="today" id="today"></div>
  <h2>${esc(c.faqTitle)}</h2>
  ${c.faq.map(q => `<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}
  ${contact(t)}`;
}

function renderToday() {
  const t = T(), c = t.care, box = $("#today");
  if (!box) return;
  const st = careState();
  const kind = st.kind || "botox";
  const dateStr = st.date || new Date().toISOString().slice(0, 10);
  const d0 = new Date(dateStr + "T00:00:00"), now = new Date(); now.setHours(0, 0, 0, 0);
  const n = Math.round((now - d0) / 864e5);
  const fmt = d => d.toLocaleDateString(lang === "uk" ? "uk-UA" : lang, { day: "numeric", month: "long", year: "numeric" });
  if (isNaN(n)) { box.innerHTML = ""; return; }
  if (n < 0) {
    box.innerHTML = `<p class="day">${esc(c.today)}</p><p style="margin-top:8px">${esc(c.notYet.replace("{n}", -n))}</p>`;
    return;
  }
  const phases = c.phases[kind];
  const idx = phases.findIndex(p => n >= p[0] && n <= p[1]);
  const p = phases[idx];
  const review = new Date(d0); review.setDate(review.getDate() + 14);
  const next = new Date(d0); next.setDate(next.getDate() + (kind === "botox" ? 105 : 270));
  box.innerHTML = `<p class="kicker" style="color:var(--sage)">${esc(c.today)}</p>
    <p class="day">${esc(c.dayN.replace("{n}", n))}</p>
    <div class="progress">${phases.map((_, i) => `<i class="${i <= idx ? "on" : ""}"></i>`).join("")}</div>
    <h3>${esc(p[2])}</h3>${list(p[3])}
    <p class="next">${esc(c.review)}: <b>${fmt(review)}</b><br>${esc(c.nextVisit)}: <b>${fmt(next)}</b></p>`;
}

function contact(t) {
  if (!CLINIC.phone && !CLINIC.whatsapp) return "";
  return `<div class="contact">
    ${CLINIC.phone ? `<a class="btn primary" href="tel:${esc(CLINIC.phone)}">${ICON('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>')}${esc(t.contact.call)}</a>` : ""}
    ${CLINIC.whatsapp ? `<a class="btn ghost" href="https://wa.me/${esc(CLINIC.whatsapp)}" target="_blank" rel="noopener">${esc(t.contact.whatsapp)}</a>` : ""}
  </div>`;
}

/* ---------- Render general ---------- */
const VIEWS = { home: viewHome, botox: viewBotox, fillers: viewFillers, gallery: viewGallery, care: viewCare };

function render() {
  const t = T();
  document.documentElement.lang = lang;
  document.title = (CLINIC.name ? CLINIC.name + " · " : "") + t.appTitle + " · " + t.appSub;
  document.querySelectorAll("[data-t]").forEach(el => { el.textContent = get(t, el.dataset.t); });
  if (CLINIC.name) $(".brand b").textContent = CLINIC.name;
  $("#lang").innerHTML = LANGS.map(l => `<option value="${l}" ${l === lang ? "selected" : ""}>${window.I18N[l].langName}</option>`).join("");
  $("#tabs").innerHTML = TABS.map(([k, col, ic]) =>
    `<button type="button" data-go="${k}" style="--tc:var(--${col});--tcs:var(--${col}-soft)" ${k === tab ? 'aria-current="page"' : ""}><span class="pill">${ICON(ic)}</span>${esc(t.nav[k])}</button>`).join("");
  for (const k in VIEWS) {
    const el = $("#v-" + k);
    el.classList.toggle("on", k === tab);
    el.innerHTML = k === tab ? VIEWS[k](t) : "";
  }
  document.body.dataset.sec = tab;
  if (tab === "care") renderToday();
}

function go(k) {
  if (k === tab) return;
  tab = k;
  history.replaceState(null, "", "#" + k);
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]");
  if (g) { go(g.dataset.go); return; }
  const k = e.target.closest("[data-kind]");
  if (k) {
    const st = careState();
    st.kind = k.dataset.kind; st.date = st.date || $("#cdate").value;
    store.set("care", JSON.stringify(st));
    document.querySelectorAll("[data-kind]").forEach(b => b.setAttribute("aria-pressed", b === k));
    renderToday();
  }
});
document.addEventListener("input", e => {
  if (e.target.matches(".ba input[type=range]")) e.target.closest(".stage").style.setProperty("--p", e.target.value + "%");
  if (e.target.id === "cdate") {
    const st = careState();
    st.date = e.target.value; st.kind = st.kind || "botox";
    store.set("care", JSON.stringify(st));
    renderToday();
  }
});
$("#lang").addEventListener("change", e => { lang = e.target.value; store.set("lang", lang); render(); });

/* Si una foto no carga (sin conexión o visor que bloquea imágenes externas), se oculta con elegancia. */
document.addEventListener("error", e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  const block = img.closest(".photoblock");
  if (img.classList.contains("ph")) img.classList.add("noimg");
  else img.remove();
  if (block && !block.querySelector("img")) block.remove();
}, true);

/* ---------- Instalación (PWA) ---------- */
let embedded = false;
try { embedded = window.top !== window.self; } catch (e) { embedded = true; }
const isStandalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let deferred = null;
window.addEventListener("beforeinstallprompt", e => {
  if (embedded) return; e.preventDefault(); deferred = e; $("#installBtn").classList.add("show"); });
if (!isStandalone && !embedded && isIOS) $("#installBtn").classList.add("show");
$("#installBtn").addEventListener("click", async () => {
  if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; $("#installBtn").classList.remove("show"); return; }
  const t = T();
  $("#dlgTitle").textContent = isIOS ? t.install.iosTitle : t.install.btn;
  $("#dlgText").textContent = isIOS ? t.install.ios : t.install.android;
  $("#dlgClose").textContent = t.install.close;
  $("#installDlg").showModal();
});
$("#dlgClose").addEventListener("click", () => $("#installDlg").close());
window.addEventListener("appinstalled", () => $("#installBtn").classList.remove("show"));

if ("serviceWorker" in navigator && !embedded) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

render();
