/* =========================================================
   PAGE COMPÉTENCES : une liste, pas des cartes
   - chaque groupe : son nom à gauche, ses compétences à droite
   - chaque compétence : une case à cocher (ajout au CV), son nom,
     une phrase concrète, puis où elle a servi, en texte
   ========================================================= */
(() => {
  "use strict";

  const CV = window.CV;
  const D = window.CV_DATA;
  const { esc, state } = CV;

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

  // La case à cocher : vide = pas sur le CV, cochée = sur le CV
  const caseCV = s => `
    <label class="cv-case" data-bulle title="Ajouter au CV / retirer du CV">
      <input type="checkbox" data-id="${s.id}" ${state.sel.has(s.id) ? "checked" : ""} aria-label="${esc(s.name)} sur le CV">
      <span class="cv-case-boite" aria-hidden="true">${CV.CHECK}</span>
    </label>`;

  const ligne = s => `
    <li class="skill" id="${s.id}">
      ${caseCV(s)}
      <div class="skill-texte">
        <h3 class="skill-nom">${esc(s.name)}</h3>
        ${s.desc ? `<p class="skill-desc">${esc(s.desc)}</p>` : ""}
        ${usages(s)}
      </div>
    </li>`;

  document.getElementById("contenu-etape").innerHTML =
    D.competences.map(g => `
      <section class="skill-group">
        <h2 class="skill-group-title">${esc(g.label)}</h2>
        <ul class="skill-list">${g.items.map(ligne).join("")}</ul>
      </section>`).join("") +
    `<section class="skill-group">
      <h2 class="skill-group-title">Certifications</h2>
      <p class="certifs">${(D.certifications || []).map(esc).join(", ")}</p>
    </section>`;

  CV.demarrerEtape();
})();
