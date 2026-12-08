/* =========================================================
   PAGE PROJETS : grille « bento »
   - projets triés du plus récent au plus ancien (champ "mois")
   - taille de la case tirée des données : vedette -> grande,
     on: true -> moyenne, on: false -> petite
   - ajout au CV : le coin replié en haut à droite de la case
   - capture affichée seulement si "image" est renseignée
   ========================================================= */
(() => {
  "use strict";

  const CV = window.CV;
  const { esc, state } = CV;

  const ORIGINES = { contribution: "Contribution" };
  const PLUS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const FLECHE = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  // Du plus récent au plus ancien ; sans mois : à la fin, dans l'ordre des données
  const projets = [...window.CV_DATA.projets].sort((a, b) =>
    (b.mois || "").localeCompare(a.mois || ""));

  const taille = pr => pr.vedette ? "grande" : pr.on ? "moyenne" : "petite";

  // Le coin replié : + quand le projet n'est pas sur le CV, ✓ quand il y est
  const coin = pr => `
    <label class="cv-coin" data-bulle title="Ajouter au CV / retirer du CV">
      <input type="checkbox" data-id="${pr.id}" ${state.sel.has(pr.id) ? "checked" : ""} aria-label="${esc(pr.title)} sur le CV">
      <span class="cv-coin-pli" aria-hidden="true"><span class="ic-plus">${PLUS}</span><span class="ic-check">${CV.CHECK}</span></span>
    </label>`;

  // « Stage chez TechAlchemy, févr. 2026 », « Projet perso, juin 2025 »
  const meta = pr => {
    const origine = pr.origine === "stage" ? `Stage${pr.lieu ? ` chez ${pr.lieu}` : ""}`
      : pr.origine === "ecole" ? `Projet d'école${pr.lieu ? ` (${pr.lieu})` : ""}`
      : pr.origine === "perso" ? "Projet perso"
      : ORIGINES[pr.origine] || "";
    const date = pr.year ? pr.year.charAt(0).toLowerCase() + pr.year.slice(1) : "";
    return esc([origine, date].filter(Boolean).join(", "));
  };

  // Ligne du dépôt : le vrai nom (« laarbre/AgentNLU »), en police à chasse fixe
  const depot = pr => {
    if (!pr.link) return "";
    const nom = pr.link.replace(/^https?:\/\/github\.com\//i, "").replace(/\/$/, "");
    return `<a class="projet-depot" href="${esc(pr.link)}" target="_blank" rel="noopener">${CV.iconeGithub}<span>${esc(nom)}</span>${FLECHE}</a>`;
  };

  const carte = pr => `
    <article class="card boite projet taille-${taille(pr)}${pr.image ? " a-image" : ""}" id="${pr.id}">
      ${coin(pr)}
      <div class="card-body">
        ${pr.image ? `<img class="projet-image" src="${esc(CV.racine + pr.image)}" alt="" loading="lazy" decoding="async">` : ""}
        <p class="projet-meta">${meta(pr)}</p>
        <h2 class="titre-carte">${esc(pr.title)}</h2>
        <p class="projet-desc">${esc(pr.desc)}</p>
        ${pr.note ? `<p class="projet-note">${esc(pr.note)}</p>` : ""}
        <div class="projet-pied">
          <div class="tags projet-tech">${pr.stack.split("·").map(t => `<span>${esc(t.trim())}</span>`).join("")}</div>
          ${depot(pr)}
        </div>
      </div>
    </article>`;

  document.getElementById("contenu-etape").innerHTML =
    `<div class="cards bento">${projets.map(carte).join("")}</div>`;

  CV.demarrerEtape();
})();
