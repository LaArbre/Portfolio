/* =========================================================
   RENDU DU CV
   Une seule fonction pour l'aperçu en direct, la page finale,
   l'intro et l'impression PDF.
   ========================================================= */
(() => {
  "use strict";

  const D = window.CV_DATA;
  const { state, esc, on, $, $$ } = window.CV;
  const CV = window.CV;
  const A4_W = 794;   // 210 mm à 96 dpi
  CV.A4_H = 1123;     // 297 mm à 96 dpi

  /* ---------- QR code du site (bibliothèque qrcode-generator) ---------- */
  let qrCache = null;
  function qrSite() {
    if (qrCache !== null) return qrCache;
    const url = D.profil.site;
    if (!url || typeof window.qrcode !== "function") return ""; // bibliothèque indisponible : pas de QR
    const qr = window.qrcode(0, "M");
    qr.addData(url);
    qr.make();
    const n = qr.getModuleCount();
    let path = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
    qrCache = `
      <a class="cv-qr" href="${esc(url)}" aria-label="Site : ${esc(url)}">
        <svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img"><title>${esc(url)}</title><path d="${path}"/></svg>
      </a>`;
    return qrCache;
  }

  /* ---------- Contenu commun aux deux versions ---------- */
  const contenu = () => {
    const p = D.profil;
    const acc = p.accroches.find(a => a.id === state.accroche);
    return {
      p,
      titre: acc ? acc.text : "",
      // Le profil est toujours complet ; seuls compétences, parcours et projets sont au choix
      contacts: p.contacts.filter(c => c.cv),
      site: (p.site || "").replace(/^https?:\/\//, "").replace(/\/$/, ""),
      groupes: D.competences.filter(g => !g.certif).map(g => ({ ...g, items: g.items.filter(on) })).filter(g => g.items.length),
      certifs: D.competences.filter(g => g.certif).flatMap(g => g.items.filter(on)).map(c => c.name),
      langues: p.langues,
      loisirs: p.loisirs,
      xps: D.experiences.filter(on),
      forms: D.formations.filter(on),
      projs: D.projets.filter(on)
    };
  };
  const stack = pr => pr.stack.split("·").map(t => t.trim()).join(", ");

  /* ---------- Version mise en page (par défaut) : deux colonnes ---------- */
  const renderMiseEnPage = () => {
    const c = contenu();
    const side = [
      c.groupes.length ? `
        <section class="cv-sec">
          <h2>Compétences</h2>
          ${c.groupes.map(g => `
            <div class="cv-groupe" data-cv="${g.id}">
              <h3>${esc(g.label)}</h3>
              <p class="cv-liste">${g.items.map(i => `<span data-cv="${i.id}">${esc(i.name)}</span>`).join(", ")}</p>
            </div>`).join("")}
        </section>` : "",
      c.certifs.length ? `
        <section class="cv-sec">
          <h2>Certifications</h2>
          <p class="cv-liste">${c.certifs.map(esc).join(", ")}</p>
        </section>` : "",
      c.langues.length ? `
        <section class="cv-sec">
          <h2>Langues</h2>
          <ul class="cv-list">${c.langues.map(l => `<li data-cv="${l.id}">${esc(l.name)} <em>${esc(l.level)}</em></li>`).join("")}</ul>
        </section>` : "",
      c.loisirs.length ? `
        <section class="cv-sec">
          <h2>Centres d'intérêt</h2>
          <ul class="cv-list">${c.loisirs.map(l => `<li data-cv="${l.id}">${esc(l.name)}</li>`).join("")}</ul>
        </section>` : ""
    ].join("");

    const entree = (id, titre, date, sous, puces) => `
      <div class="cv-entry" data-cv="${id}">
        <p class="cv-entry-top"><strong>${esc(titre)}</strong> <span class="cv-date">${esc(date)}</span></p>
        <p class="cv-entry-sub">${esc(sous)}</p>
        ${puces && puces.length ? `<ul class="cv-bullets">${puces.map(b => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
      </div>`;

    const main = [
      `<section class="cv-sec">
          <h2>Profil</h2>
          <p class="cv-resume">${esc(c.p.resume)}</p>
        </section>`,
      c.xps.length ? `
        <section class="cv-sec">
          <h2>Expérience professionnelle</h2>
          ${c.xps.map(x => entree(x.id, x.role, x.date, x.company, state.details ? x.bullets : null)).join("")}
        </section>` : "",
      c.forms.length ? `
        <section class="cv-sec">
          <h2>Formation</h2>
          ${c.forms.map(f => entree(f.id, f.title, f.date, f.school)).join("")}
        </section>` : "",
      c.projs.length ? `
        <section class="cv-sec">
          <h2>Projets</h2>
          <div class="cv-projects">
          ${c.projs.map(pr => `
            <div class="cv-project" data-cv="${pr.id}">
              <p><strong>${esc(pr.title)}</strong> <span class="cv-stack">(${esc(stack(pr))})</span></p>
              ${state.details ? `<p class="cv-project-desc">${esc(pr.desc)}</p>` : ""}
            </div>`).join("")}
          </div>
        </section>` : ""
    ].join("");

    const empty = !side.trim() && !main.trim();

    return `
      <article class="cv-sheet">
        <header class="cv-head">
          <div class="cv-ident">
            <h1 class="cv-name">${esc(c.p.prenom)} <b>${esc(c.p.nom)}</b></h1>
            <p class="cv-title">${esc(c.titre)}</p>
            ${c.p.disponibilite ? `<p class="cv-dispo">${esc(c.p.disponibilite)}</p>` : ""}
          </div>
          <ul class="cv-contacts">${c.contacts.map(x => `<li>${x.href ? `<a href="${esc(x.href)}">${esc(x.value)}</a>` : esc(x.value)}</li>`).join("")}${c.site ? `<li><a href="${esc(c.p.site)}">${esc(c.site)}</a></li>` : ""}</ul>
          ${qrSite()}
        </header>
        ${empty
          ? `<div class="cv-empty">Ce CV est vide pour l'instant.<br>Cochez des éléments dans les étapes pour le remplir.</div>`
          : `<div class="cv-body"><div class="cv-main">${main}</div><aside class="cv-side">${side}</aside></div>`}
      </article>`;
  };

  /* ---------- Version simple, pour les sites d'emploi ----------
     Une colonne, dans l'ordre que les robots attendent, titres classiques,
     une ligne par poste avec ses dates, compétences en lignes de texte. */
  const renderSimple = () => {
    const c = contenu();
    const ligneContacts = [...c.contacts.map(x => x.value), c.site].filter(Boolean);
    const sec = (titre, corps) => corps ? `<section class="cvs-sec"><h2>${titre}</h2>${corps}</section>` : "";
    const entree = (id, titre, sous, date, puces) => `
      <div class="cvs-entry" data-cv="${id}">
        <p class="cvs-entry-top"><strong>${esc(titre)}</strong>, ${esc(sous)}<span class="cvs-sep"> | </span><span class="cvs-date">${esc(date)}</span></p>
        ${puces && puces.length ? `<ul class="cvs-bullets">${puces.map(b => `<li>• ${esc(b)}</li>`).join("")}</ul>` : ""}
      </div>`;
    const corps = [
      sec("Profil", `<p>${esc(c.p.resume)}</p>`),
      sec("Expérience professionnelle", c.xps.map(x => entree(x.id, x.role, x.company, x.date, state.details ? x.bullets : null)).join("")),
      sec("Formation", c.forms.map(f => entree(f.id, f.title, f.school, f.date)).join("")),
      sec("Projets", c.projs.map(pr => `
        <div class="cvs-entry" data-cv="${pr.id}">
          <p class="cvs-entry-top"><strong>${esc(pr.title)}</strong> (${esc(stack(pr))})${state.details ? ` : ${esc(pr.desc)}` : ""}</p>
        </div>`).join("")),
      sec("Compétences", [
        ...c.groupes.map(g => `<p data-cv="${g.id}"><strong>${esc(g.label)} :</strong> ${g.items.map(i => esc(i.name)).join(", ")}</p>`),
        c.certifs.length ? `<p><strong>Certifications :</strong> ${c.certifs.map(esc).join(", ")}</p>` : ""
      ].join("")),
      sec("Langues", c.langues.length ? `<p>${c.langues.map(l => `${esc(l.name)} (${esc(l.level)})`).join(", ")}</p>` : ""),
      sec("Centres d'intérêt", c.loisirs.length ? `<p>${c.loisirs.map(l => esc(l.name)).join(", ")}</p>` : "")
    ].join("");

    return `
      <article class="cv-sheet cv-simple">
        <header class="cvs-head">
          <div>
            <h1 class="cvs-name">${esc(c.p.prenom)} ${esc(c.p.nom)}</h1>
            <p class="cvs-title">${esc(c.titre)}</p>
            <p class="cvs-contacts">${ligneContacts.map(esc).join('<span class="cvs-sep"> | </span>')}</p>
            ${c.p.disponibilite ? `<p class="cvs-dispo">${esc(c.p.disponibilite)}</p>` : ""}
          </div>
          ${qrSite()}
        </header>
        ${corps}
      </article>`;
  };

  /* Version choisie près du bouton de téléchargement (page CV) ; mise en page par défaut */
  CV.versionCV = (() => { try { return localStorage.getItem("cvb:version") === "simple" ? "simple" : "mise"; } catch { return "mise"; } })();
  CV.choisirVersion = v => {
    CV.versionCV = v === "simple" ? "simple" : "mise";
    try { localStorage.setItem("cvb:version", CV.versionCV); } catch { /* navigation privée */ }
  };
  CV.renderCV = (version = "mise") => version === "simple" ? renderSimple() : renderMiseEnPage();

  /* ---------- Aperçus : la feuille A4 réduite à la largeur du cadre ---------- */
  const resizeObs = new ResizeObserver(entries => entries.forEach(e => fit(e.target)));
  function fit(frame) {
    const scaler = frame.firstElementChild;
    if (!scaler) return;
    const scale = Math.min(1, frame.clientWidth / A4_W);
    scaler.style.transform = `scale(${scale})`;
    frame.style.height = `${scaler.firstElementChild.offsetHeight * scale}px`;
  }

  /* Remplit tous les éléments .js-preview de la page */
  /* Un aperçu caché (celui de la bulle "Votre CV" tant qu'elle n'est pas ouverte)
     n'est pas redessiné à chaque coche : il est marqué "périmé" et redessiné
     seulement au moment où il s'affiche (voir CV.rafraichirApercus). */
  const estCache = frame => {
    const pop = frame.closest(".apercu-pop");
    return pop && getComputedStyle(pop).visibility === "hidden";
  };

  CV.updatePreviews = (flashIds = [], { tout = false } = {}) => {
    const html = {};
    $$(".js-preview").forEach(frame => {
      if (!tout && estCache(frame)) { frame.dataset.perime = "1"; return; }
      delete frame.dataset.perime;
      // data-version="choisie" : l'aperçu suit la version choisie (page CV) ; sinon, mise en page
      const v = frame.dataset.version === "choisie" ? CV.versionCV : "mise";
      html[v] ??= CV.renderCV(v);
      frame.innerHTML = `<div class="cv-scaler">${html[v]}</div>`;
      fit(frame);
      if (!frame.dataset.observed) { resizeObs.observe(frame); frame.dataset.observed = "1"; }
      if (!CV.reduceMotion) flashIds.forEach(id => $$(`[data-cv="${id}"]`, frame).forEach(el => el.classList.add("flash")));
    });
  };
  CV.onChange(added => CV.updatePreviews(added));

  /* Redessine les aperçus marqués périmés (appelé juste avant d'en afficher un) */
  CV.rafraichirApercus = () => {
    if ($$(".js-preview[data-perime]").length) CV.updatePreviews([], { tout: true });
  };

  /* ---------- Impression / export PDF ---------- */
  const printRoot = document.createElement("div");
  printRoot.id = "print-root";
  printRoot.setAttribute("aria-hidden", "true");
  document.body.appendChild(printRoot);

  const fillPrintRoot = () => { printRoot.innerHTML = CV.renderCV(CV.versionCV); };
  window.addEventListener("beforeprint", fillPrintRoot);

  CV.imprimer = () => {
    fillPrintRoot();
    const title = document.title;
    // Titre du document = nom du fichier PDF proposé
    document.title = `CV_${D.profil.prenom}_${D.profil.nom}${CV.versionCV === "simple" ? "_simple" : ""}`;
    window.print();
    setTimeout(() => { document.title = title; }, 500);
  };
})();
