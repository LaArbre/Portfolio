/* =========================================================
   PAGE COMPÉTENCES : une liste compacte, le détail au clic
   - chaque groupe : son nom à gauche (reste visible en défilant),
     combien sont sur le CV, « Tout » / « Aucun »
   - chaque compétence : une case (ajout au CV), son nom et où elle a
     servi en chiffres ; un clic sur le nom ouvre la phrase et les liens
   - dans un groupe, les plus utilisées d'abord
   ========================================================= */
(() => {
  "use strict";

  const CV = window.CV;
  const D = window.CV_DATA;
  const { esc, state } = CV;

  const CHEVRON = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // « Utilisé dans Pupsbot, Traitement communication et le BTS SIO »
  const usages = s => {
    const liens = s.usages.map(id => {
      const u = CV.trouver(id);
      return u ? `<a href="${CV.urlEtape(u.page)}#${id}">${esc(u.label)}</a>` : "";
    }).filter(Boolean);
    if (!liens.length) return "";
    const liste = liens.length > 1 ? `${liens.slice(0, -1).join(", ")} et ${liens.at(-1)}` : liens[0];
    return `<p class="skill-usages">Utilisé dans ${liste}</p>`;
  };

  // « 4 projets · 2 expériences » : la preuve, plutôt qu'une jauge de niveau
  const TYPES = [["p-", "projet", "projets"], ["x-", "expérience", "expériences"], ["f-", "formation", "formations"]];
  const valides = s => s.usages.filter(id => CV.trouver(id));
  const compte = s => {
    const ids = valides(s);
    return TYPES.map(([pre, un, plusieurs]) => {
      const n = ids.filter(id => id.startsWith(pre)).length;
      return n ? `${n} ${n > 1 ? plusieurs : un}` : "";
    }).filter(Boolean).join(" · ");
  };

  // La case à cocher : vide = pas sur le CV, cochée = sur le CV
  const caseCV = s => `
    <label class="cv-case" data-bulle title="Ajouter au CV / retirer du CV">
      <input type="checkbox" data-id="${s.id}" ${state.sel.has(s.id) ? "checked" : ""} aria-label="${esc(s.name)} sur le CV">
      <span class="cv-case-boite" aria-hidden="true">${CV.CHECK}</span>
    </label>`;

  const ligne = s => {
    const detail = (s.desc ? `<p class="skill-desc">${esc(s.desc)}</p>` : "") + usages(s);
    const c = compte(s);
    const nom = `<span class="skill-nom-texte">${esc(s.name)}</span>${c ? `<span class="skill-compte">${c}</span>` : ""}`;
    return `
    <li class="skill" id="${s.id}">
      ${caseCV(s)}
      ${detail
        ? `<button type="button" class="skill-nom" aria-expanded="false" aria-controls="d-${s.id}">${nom}${CHEVRON}</button>
           <div class="skill-detail" id="d-${s.id}" hidden>${detail}</div>`
        : `<span class="skill-nom">${nom}</span>`}
    </li>`;
  };

  // Les plus utilisées d'abord (à égalité, l'ordre des données)
  const trier = items => items.map((s, i) => [s, i])
    .sort((a, b) => valides(b[0]).length - valides(a[0]).length || a[1] - b[1])
    .map(([s]) => s);

  const groupe = g => `
    <section class="skill-group" data-groupe="${g.id}">
      <header class="skill-group-head">
        <h2 class="skill-group-title">${esc(g.label)}</h2>
        <p class="skill-group-compte" aria-live="polite"></p>
        <div class="skill-group-actions">
          <button type="button" data-tout="1">Tout</button>
          <button type="button" data-tout="0">Aucun</button>
        </div>
      </header>
      <ul class="skill-list">${trier(g.items).map(ligne).join("")}</ul>
    </section>`;

  const racine = document.getElementById("contenu-etape");
  racine.innerHTML = D.competences.map(groupe).join("");

  /* ---------- Compteur « 3/5 sur le CV » de chaque groupe ---------- */
  const majCompteurs = () => {
    D.competences.forEach(g => {
      const n = g.items.filter(s => state.sel.has(s.id)).length;
      const sec = racine.querySelector(`[data-groupe="${g.id}"]`);
      sec.querySelector(".skill-group-compte").innerHTML = `<strong>${n}</strong>/${g.items.length} sur le CV`;
      sec.querySelector('[data-tout="1"]').disabled = n === g.items.length;
      sec.querySelector('[data-tout="0"]').disabled = n === 0;
    });
  };
  majCompteurs();
  CV.onChange(majCompteurs);

  /* ---------- Ouvrir / fermer le détail ; tout cocher / rien ---------- */
  const ouvrir = (btn, oui) => {
    btn.setAttribute("aria-expanded", String(oui));
    btn.closest(".skill").classList.toggle("is-ouvert", oui);
    document.getElementById(btn.getAttribute("aria-controls")).hidden = !oui;
  };
  racine.addEventListener("click", e => {
    const nom = e.target.closest("button.skill-nom");
    if (nom) return ouvrir(nom, nom.getAttribute("aria-expanded") !== "true");
    const tout = e.target.closest("[data-tout]");
    if (tout) {
      const g = D.competences.find(x => x.id === tout.closest("[data-groupe]").dataset.groupe);
      CV.setMany(g.items.map(s => s.id), tout.dataset.tout === "1");
    }
  });

  // Arrivée par un lien (…/competences/index.html#s-sql) : on ouvre cette compétence
  const cible = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const btnCible = cible && cible.querySelector("button.skill-nom");
  if (btnCible) ouvrir(btnCible, true);

  CV.demarrerEtape();
})();
