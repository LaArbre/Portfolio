/* =========================================================
   PAGE PROJETS : grille de projets
   Bas de chaque carte : "Sur le CV" à gauche, lien GitHub à droite
   ========================================================= */
(() => {
  "use strict";

  const CV = window.CV;
  const projets = window.CV_DATA.projets;
  const { esc } = CV;

  const GITHUB = CV.iconeGithub;

  const carte = pr => `
    <article class="card boite" id="${pr.id}">
      <div class="card-body">
        <div class="card-top"><strong class="titre-carte">${esc(pr.title)}</strong>${pr.year ? `<span class="date">${esc(pr.year)}</span>` : ""}</div>
        <div class="card-sub mono">${esc(pr.stack)}</div>
        <p>${esc(pr.desc)}</p>
      </div>
      <div class="card-pied">
        ${CV.interrupteur(pr.id)}
        ${pr.link ? `<a class="pastille pastille-lien" href="${esc(pr.link)}" target="_blank" rel="noopener" aria-label="Voir le dépôt GitHub de ${esc(pr.title)}">${GITHUB}<span>GitHub</span></a>` : ""}
      </div>
    </article>`;

  document.getElementById("contenu-etape").innerHTML =
    `<div class="cards projets-grid">${projets.map(carte).join("")}</div>`;

  CV.demarrerEtape();
})();
