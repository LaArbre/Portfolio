/* =========================================================
   THÈME : sombre par défaut, clair au choix du visiteur
   Chargé dans le <head> sans "defer" : le thème est posé avant
   le premier affichage, donc pas d'éclair blanc au chargement.
   Le choix est gardé d'une page à l'autre (localStorage).
   Bouton : tout élément <button data-theme-bouton> (accueil,
   bandeau du haut). Il reçoit ici son icône et son libellé.
   ========================================================= */
(() => {
  "use strict";

  const CLE = "cvb:theme";
  const racine = document.documentElement;

  const lire = () => { try { return localStorage.getItem(CLE); } catch { return null; } };
  const ecrire = v => { try { localStorage.setItem(CLE, v); } catch { /* navigation privée : tant pis */ } };

  const appliquer = theme => {
    if (theme === "light") racine.dataset.theme = "light";
    else delete racine.dataset.theme;
  };
  appliquer(lire());

  const estClair = () => racine.dataset.theme === "light";

  /* Soleil = "passer au clair" (affiché en sombre), lune = "passer au sombre" */
  /* (deux icônes séparées : chacune est recentrée optiquement à part, voir CV.optique) */
  const ICONE = `<svg class="ic-soleil" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>
      </g></svg><svg class="ic-lune" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;

  const libeller = b => {
    const texte = estClair() ? "Passer au thème sombre" : "Passer au thème clair";
    b.setAttribute("aria-label", texte);
    b.title = texte;
  };

  /* Le bandeau du haut est construit par barre-progression.js */
  window.Theme = { bouton: (cls = "") => `<button type="button" class="theme-bouton ${cls}" data-theme-bouton>${ICONE}</button>` };

  const preparer = () => document.querySelectorAll("[data-theme-bouton]").forEach(b => {
    if (!b.firstElementChild) b.innerHTML = ICONE;
    libeller(b);
  });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-theme-bouton]");
    if (!b) return;
    const suivant = estClair() ? "dark" : "light";
    appliquer(suivant);
    ecrire(suivant);
    preparer();
    // L'autre icône vient d'apparaître : on la recentre optiquement
    if (window.CV && CV.optique) document.querySelectorAll("[data-theme-bouton]").forEach(x => CV.optique(x));
  });

  /* Les scripts "defer" (dont le bandeau) ont tourné avant DOMContentLoaded : tous les boutons existent */
  document.addEventListener("DOMContentLoaded", preparer);
})();
