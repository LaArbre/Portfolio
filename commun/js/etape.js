/* =========================================================
   OUTILS DES PAGES D'ÉTAPE (profil, compétences, parcours, projets)
   - carte avec interrupteur discret "Sur le CV"
   (l'aperçu du CV est dans la barre du haut)
   ========================================================= */
(() => {
  "use strict";

  const CV = window.CV;
  const { state, $ } = CV;

  /* ---------- Composants HTML ---------- */

  /* Petit interrupteur "✓ Sur le CV / + Ajouter au CV" */
  CV.interrupteur = id => `
    <label class="cv-toggle">
      <input type="checkbox" data-id="${id}" ${state.sel.has(id) ? "checked" : ""}>
      <span class="pastille cv-toggle-on">${CV.CHECK} Sur le CV</span>
      <span class="pastille cv-toggle-off">+ Ajouter au CV</span>
    </label>`;

  /* Logo GitHub, pour les pastilles « GitHub » (Projets, Parcours) */
  CV.iconeGithub = `<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`;

  /* Carte de contenu (expérience, formation, projet) avec son interrupteur */
  CV.carte = (id, inner) => `
    <article class="card boite" id="${id}">
      <div class="card-body">${inner}</div>
      ${CV.interrupteur(id)}
    </article>`;

  CV.bloc = (title, hint, inner) => `
    <section class="block">
      <div class="block-head"><div><h2>${title}</h2>${hint ? `<p>${hint}</p>` : ""}</div></div>
      ${inner}
    </section>`;

  /* ---------- Événements ---------- */
  document.addEventListener("change", e => {
    if (!e.target.matches("input[data-id]")) return;
    CV.setMany([e.target.dataset.id], e.target.checked);
    // Seule la pastille cliquée change de texte : on ne recentre qu'elle
    // (pour le rond +/✓ de Parcours : sa nouvelle icône et la bulle « Sur le CV »)
    const zone = e.target.closest(".cv-toggle, .cv-rond, .cv-coin, .cv-case");
    if (zone) CV.optique(zone);
    // Boutons marqués data-bulle : une petite bulle « Sur le CV » / « Retiré du CV » monte et s'efface
    const hote = e.target.closest("[data-bulle]");
    if (hote) {
      hote.querySelector(".cv-bulle")?.remove();
      const bulle = document.createElement("span");
      bulle.className = "cv-bulle";
      bulle.setAttribute("aria-hidden", "true");
      bulle.textContent = e.target.checked ? "Sur le CV" : "Retiré du CV";
      hote.append(bulle);
      CV.optique(hote);
      bulle.addEventListener("animationend", () => bulle.remove());
      setTimeout(() => bulle.remove(), 1600); // au cas où l'animation ne se termine pas (onglet en arrière-plan)
    }
  });

  /* À appeler par chaque page, une fois son contenu affiché */
  CV.demarrerEtape = () => {
    CV.updatePreviews();
    // (le centrage optique de toute la page est fait une seule fois, juste avant l'affichage : voir etat.js)
    // Lien vers un élément précis (ex. parcours/index.html#x-jgsi) : le contenu
    // est créé en JS, on fait donc défiler jusqu'à lui une fois affiché
    if (location.hash.length > 1) {
      const cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (cible) requestAnimationFrame(() => cible.scrollIntoView({ block: "center" }));
    }
  };
})();
