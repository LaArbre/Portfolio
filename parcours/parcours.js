/* =========================================================
   PAGE PARCOURS
   1. La frise : une seule ligne dans le temps, colorée selon
      l'activité. Études au-dessus, stages et emplois en dessous.
      Un cercle au début et à la fin de chaque élément.
      Les longueurs sont représentatives, pas à l'échelle :
      une longue période reste plus longue, sans écraser les
      stages de quelques semaines.
   2. Le détail : les mêmes éléments, dans le même ordre
      (ce qui commence avant est avant). Survoler un élément de
      la frise fait défiler le détail jusqu'à lui.
   Positions posées en JS (el.style) : la politique de sécurité
   du site interdit les attributs style="" dans le HTML.
   ========================================================= */
(() => {
  "use strict";

  const CV = window.CV;
  const { experiences, formations } = window.CV_DATA;
  const { esc } = CV;

  const NOMS = { etude: "Formation", stage: "Stage", emploi: "Emploi" };

  /* ---------- Les éléments, dans l'ordre du temps ---------- */
  const mois = s => { const [a, m] = s.split("-").map(Number); return a * 12 + m - 1; };
  const elements = [
    ...formations.map(f => ({ ...f, type: "etude" })),
    ...experiences
  ]
    .filter(e => e.periodes && e.periodes.length)
    .map(e => ({
      ...e,
      // [début, fin[ en mois ; une fin "null" (à venir) devient une courte amorce
      spans: e.periodes.map(([d, f]) => [mois(d), f ? mois(f) + 1 : mois(d) + 3, !f])
    }))
    .sort((a, b) => a.spans[0][0] - b.spans[0][0] || (a.type === "etude" ? -1 : 1));

  /* ---------- Le détail : les cartes ---------- */
  const DETAILS = window.CV_DATA.details || {};

  // Le détail caché, en deux temps : ce qu'est l'endroit, puis les grands titres
  const detail = e => {
    const d = DETAILS[e.id] || { points: (e.bullets || []).map(b => [b, ""]) };
    // Rond GitHub, posé juste après le grand titre, avant les deux-points
    const github = (url, titre) =>
      `<a class="lien-github" href="${esc(url)}" target="_blank" rel="noopener" aria-label="Voir le code sur GitHub : ${esc(titre)}" title="Voir le code sur GitHub">${CV.iconeGithub}</a>`;
    const lien = l => l.url.startsWith("#")
      ? `<a class="detail-lien" href="${esc(l.url)}" data-vers="${esc(l.url.slice(1))}">${esc(l.texte)}</a>`
      : `<a class="detail-lien" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.texte)} <span aria-hidden="true">↗</span></a>`;
    return `
      ${d.texte ? `<p class="detail-texte">${esc(d.texte)}</p>` : ""}
      ${d.points?.length ? `
        <div class="detail-section">
          ${d.titre ? `<h3 class="detail-titre">${esc(d.titre)}</h3>` : ""}
          <ul class="detail-points">${d.points.map(([t, l, git]) =>
            `<li>${l ? `<strong>${esc(t)}</strong>${git ? ` ${github(git, t)}` : ""} : ${esc(l)}` : esc(t)}</li>`).join("")}</ul>
        </div>` : ""}
      ${d.liens?.length ? `<p class="detail-liens">${d.liens.map(lien).join("")}</p>` : ""}
      ${e.tags?.length ? `<div class="tags">${e.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}`;
  };

  // Ajout au CV : un simple rond, + quand l'élément n'y est pas, ✓ quand il y est
  const PLUS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.5v9M3.5 8h9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const rondCV = e => `
    <label class="cv-rond" title="Ajouter au CV / retirer du CV">
      <input type="checkbox" data-id="${e.id}" ${CV.state.sel.has(e.id) ? "checked" : ""} aria-label="Sur le CV : ${esc(e.court)}">
      <span class="cv-rond-ic" aria-hidden="true"><span class="ic-plus">${PLUS}</span><span class="ic-check">${CV.CHECK}</span></span>
    </label>`;

  // Lien vers le diplôme : n'apparaît que lorsque le fichier est renseigné (champ "certificat")
  const DOC = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.5h5.5L12.5 4.5v10H4z M9.5 1.5v3h3 M6 8h4.5 M6 10.5h4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
  const certificat = e => e.certificat
    ? `<a class="pastille pastille-lien" href="${esc(/^https?:/.test(e.certificat) ? e.certificat : `../${e.certificat}`)}" target="_blank" rel="noopener" aria-label="Voir le diplôme : ${esc(e.court)}">${DOC}<span>Diplôme</span></a>`
    : "";

  // Une carte : la flèche d'abord, le titre et le lieu, puis la date et l'ajout au CV sur une même ligne à droite
  const carte = e => {
    const titre = e.type === "etude" ? e.title : e.role;
    const lieu = e.type === "etude" ? e.school : e.company;
    return `
    <article class="card boite carte-parcours type-${e.type}" id="${e.id}">
      <div class="carte-tete">
        <button type="button" class="card-plier" aria-expanded="false" aria-controls="${e.id}-detail"
          aria-label="Voir le détail : ${esc(e.court)}" title="Voir le détail">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="carte-titres">
          <strong class="titre-carte">${esc(titre)}</strong>
          <p class="carte-meta">
            <span class="type"><span class="type-point" aria-hidden="true"></span>${NOMS[e.type]}</span>
            <span class="card-sub">${esc(lieu)}</span>
            ${certificat(e)}
          </p>
        </div>
        <div class="carte-droite">
          <span class="date">${esc(e.date)}</span>
          ${rondCV(e)}
        </div>
      </div>
      <div class="card-cache" id="${e.id}-detail" inert>
        <div><div class="carte-detail">${detail(e)}</div></div>
      </div>
    </article>`;
  };

  const tactile = !matchMedia("(hover: hover)").matches;

  document.getElementById("contenu-etape").innerHTML = `
    <section class="frise" aria-label="Frise du parcours">
      <div class="frise-defile"><div class="frise-piste"></div></div>
      <p class="frise-legende">
        <span><span class="type-point type-etude" aria-hidden="true"></span>Formation</span>
        <span><span class="type-point type-stage" aria-hidden="true"></span>Stage</span>
        <span><span class="type-point type-emploi" aria-hidden="true"></span>Emploi</span>
      </p>
    </section>
    ${CV.bloc("Le détail", tactile
      ? "Touchez un élément de la frise pour le retrouver ici."
      : "Survolez un élément de la frise pour le retrouver ici.",
      `<div class="cards">${elements.map(carte).join("")}</div>`)}`;

  /* ---------- La frise ---------- */
  const frise = document.querySelector(".frise");
  const defile = frise.querySelector(".frise-defile");
  const piste = frise.querySelector(".frise-piste");

  // Tous les débuts et fins, triés : chaque intervalle entre deux devient un tronçon
  const bornes = [...new Set(elements.flatMap(e => e.spans.flatMap(([d, f]) => [d, f])))].sort((a, b) => a - b);

  // Qui est actif sur un tronçon ? Un stage ou un emploi passe devant les études (la ligne prend sa couleur)
  const PRIORITE = { stage: 3, emploi: 2, etude: 1 };
  const troncons = bornes.slice(0, -1).map((d, i) => {
    const f = bornes[i + 1];
    const qui = elements
      .filter(e => e.spans.some(([a, b]) => a < f && b > d))
      .sort((a, b) => PRIORITE[b.type] - PRIORITE[a.type])[0];
    const amorce = !!qui && qui.spans.some(([a, b, ouvert]) => ouvert && a < f && b > d);
    return { d, f, qui, amorce };
  });

  // Longueur représentative : grandit avec la durée, mais en douceur (racine carrée).
  // Les creux entre deux activités sont plus resserrés.
  const poids = t => (t.qui ? 26 + 20 * Math.sqrt(t.f - t.d) : 10 + 6 * Math.sqrt(t.f - t.d));
  const MARGE = 44;
  const H = 24; // hauteur d'une rangée de noms

  const creer = (cls, gauche, largeur, attrs = {}) => {
    const el = document.createElement(attrs.bouton ? "button" : "span");
    el.className = cls;
    if (attrs.bouton) el.type = "button";
    if (attrs.cible) el.dataset.cible = attrs.cible;
    if (attrs.label) el.setAttribute("aria-label", attrs.label);
    if (attrs.texte) el.textContent = attrs.texte;
    el.style.left = `${gauche}px`;
    if (largeur != null) el.style.width = `${largeur}px`;
    piste.append(el);
    return el;
  };

  // Largeur minimale d'un tronçon : deux cercles doivent tenir côte à côte
  const minimum = t => (t.qui ? 34 : 18);
  // Facteur d'échelle pour remplir la largeur disponible, chaque tronçon gardant son minimum.
  // Si même au minimum ça ne tient pas (petit écran), la frise défile de côté.
  const largeurs = dispo => {
    const avec = k => troncons.map(t => Math.max(minimum(t), poids(t) * k));
    let bas = 0, haut = 10;
    for (let i = 0; i < 40; i++) {
      const k = (bas + haut) / 2;
      if (avec(k).reduce((s, w) => s + w, 0) > dispo) haut = k; else bas = k;
    }
    return avec(bas);
  };

  const dessiner = () => {
    const w = largeurs(defile.clientWidth - 2 * MARGE);
    const x = {};
    let pos = MARGE;
    bornes.forEach((b, i) => { x[b] = pos; if (i < troncons.length) pos += w[i]; });
    const largeur = pos + MARGE;

    piste.replaceChildren();
    piste.style.width = `${largeur}px`;

    // La ligne : gris avant, entre et après les activités ; couleur de l'activité sinon
    creer("frise-ligne frise-vide", 0, x[bornes[0]]);
    troncons.forEach(t => t.qui
      ? creer(`frise-ligne type-${t.qui.type}${t.amorce ? " is-amorce" : ""}`, x[t.d], x[t.f] - x[t.d], { cible: t.qui.id })
      : creer("frise-ligne frise-vide", x[t.d], x[t.f] - x[t.d]));
    if (!troncons.at(-1)?.amorce) creer("frise-ligne frise-vide", pos, MARGE);

    // Cercles : début et fin de chaque période (pas de fin pour ce qui est à venir)
    // Plusieurs cercles à la même date : écartés un peu, les fins à gauche, les débuts à droite
    const cercles = {};
    elements.forEach(e => e.spans.forEach(([d, f, ouvert]) => {
      (cercles[d] ??= []).push({ e, fin: false });
      if (!ouvert) (cercles[f] ??= []).push({ e, fin: true });
    }));
    const ECART = 17; // cercle de 14px + 3px d'air
    const places = Object.entries(cercles).map(([b, liste]) => {
      b = Number(b);
      liste.sort((a, c) => c.fin - a.fin);
      const decale = i => x[b] + (i - (liste.length - 1) / 2) * ECART;
      // Entre deux cercles écartés, la ligne n'appartient ni à ce qui finit ni à ce qui commence :
      // elle prend la couleur de ce qui continue à travers cette date (le BTS entre deux stages),
      // sinon elle reste neutre.
      if (liste.length > 1) {
        const continue_ = elements
          .filter(e => e.spans.some(([a, f]) => a < b && f > b))
          .sort((a, c) => PRIORITE[c.type] - PRIORITE[a.type])[0];
        const g = decale(0), d = decale(liste.length - 1);
        if (continue_) creer(`frise-ligne type-${continue_.type}`, g, d - g, { cible: continue_.id });
        else creer("frise-ligne frise-vide frise-joint", g, d - g);
      }
      return liste.map((c, i) => [c, decale(i)]);
    });
    places.flat().forEach(([c, gauche]) => creer(`frise-cercle type-${c.e.type}`, gauche, null, { cible: c.e.id }));

    // Noms : un par étude (sur toute sa durée), un par période pour le reste
    const noms = elements.flatMap(e => e.type === "etude"
      ? [{ e, centre: (x[e.spans[0][0]] + x[e.spans.at(-1)[1]]) / 2, haut: true }]
      : e.spans.map(([d, f]) => ({ e, centre: (x[d] + x[f]) / 2, haut: false })));
    noms.forEach(n => {
      n.el = creer(`frise-nom ${n.haut ? "is-haut" : "is-bas"} type-${n.e.type}`, 0, null, {
        bouton: true, cible: n.e.id, texte: n.e.court,
        label: `${NOMS[n.e.type]} : ${n.e.court}, ${n.e.date}`
      });
    });

    // Une seule rangée de chaque côté : quand deux noms se chevauchent, ils se poussent
    // sur le côté. Les noms qui se touchent forment un groupe, centré au mieux sur
    // la position voulue de chacun.
    const ECART_NOMS = 8;
    const placer = liste => {
      const groupes = [];
      liste.sort((a, b) => a.centre - b.centre).forEach(n => {
        n.l = n.el.offsetWidth;
        let g = { noms: [n], largeur: n.l, somme: n.centre - n.l / 2 };
        g.gauche = g.somme;
        // Fusionne avec le groupe précédent tant qu'ils se chevauchent
        while (groupes.length) {
          const p = groupes.at(-1);
          if (p.gauche + p.largeur + ECART_NOMS <= g.gauche) break;
          groupes.pop();
          const decalage = p.largeur + ECART_NOMS;
          g = {
            noms: [...p.noms, ...g.noms],
            largeur: decalage + g.largeur,
            somme: p.somme + g.somme - g.noms.length * decalage
          };
          g.gauche = g.somme / g.noms.length;
        }
        if (g.noms.length === 1) g.gauche = g.somme;
        groupes.push(g);
      });
      // Pose les noms, sans sortir de la frise
      let x = 4;
      groupes.forEach(g => {
        let gauche = Math.max(g.gauche, x);
        g.noms.forEach(n => { n.gauche = gauche; gauche += n.l + ECART_NOMS; });
        x = gauche;
      });
      let fin = largeur - 4;
      [...liste].reverse().forEach(n => {
        if (n.gauche + n.l > fin) n.gauche = fin - n.l;
        fin = n.gauche - ECART_NOMS;
      });
      liste.forEach(n => { n.el.style.left = `${n.gauche}px`; });
    };
    placer(noms.filter(n => n.haut));
    placer(noms.filter(n => !n.haut));

    const ligneY = H + 10;
    piste.style.height = `${ligneY + 12 + H}px`;
    piste.style.setProperty("--ligne-y", `${ligneY}px`);
    noms.forEach(n => {
      n.el.style.top = n.haut ? `${ligneY - 14 - H + 4}px` : `${ligneY + 12}px`;
    });

    // Frise collée en haut (grands écrans) : les cartes s'arrêtent juste dessous
    const collee = getComputedStyle(frise).position === "sticky";
    document.documentElement.style.setProperty("--h-frise", collee ? `${frise.offsetHeight}px` : "0px");
    if (courant) marquer(courant);
    // Les noms viennent d'être recréés : centrage optique de leur texte
    CV.optique(piste);
  };

  /* ---------- Survol de la frise -> le détail défile ---------- */
  const reduit = matchMedia("(prefers-reduced-motion: reduce)");
  let attente = 0;
  let courant = null;

  const marquer = id => {
    piste.querySelectorAll(".is-actif").forEach(el => el.classList.remove("is-actif"));
    if (id) piste.querySelectorAll(`[data-cible="${id}"]`).forEach(el => el.classList.add("is-actif"));
  };

  /* ---------- Cartes dépliables : détail caché, la carte visée s'ouvre ---------- */
  const ouvrir = (carte, ouvert) => {
    const bouton = carte.querySelector(".card-plier");
    if (!bouton) return;
    carte.classList.toggle("is-ouvert", ouvert);
    bouton.setAttribute("aria-expanded", String(ouvert));
    const nom = bouton.getAttribute("aria-label").split(" : ")[1];
    bouton.setAttribute("aria-label", `${ouvert ? "Masquer" : "Voir"} le détail : ${nom}`);
    bouton.title = ouvert ? "Masquer le détail" : "Voir le détail";
    carte.querySelector(".card-cache").inert = !ouvert;
  };
  document.querySelector(".cards").addEventListener("click", e => {
    // Lien vers une autre carte (ex. les stages du BTS) : on y va et on l'ouvre
    const vers = e.target.closest("[data-vers]");
    if (vers) { e.preventDefault(); aller(vers.dataset.vers); return; }
    // La flèche, mais aussi tout le haut de la carte (sauf l'ajout au CV)
    const tete = e.target.closest(".carte-tete");
    if (!tete || e.target.closest(".cv-rond, a")) return;
    const carte = tete.closest(".card");
    ouvrir(carte, !carte.classList.contains("is-ouvert"));
    carte.dataset.parMain = "1"; // ouverte ou fermée à la main : la frise n'y touche plus
  });
  let ouverteParFrise = null;

  // Ajout / retrait du CV : une petite bulle « Sur le CV » ou « Retiré du CV » monte au-dessus du rond et s'efface
  document.querySelector(".cards").addEventListener("change", e => {
    const input = e.target.closest(".cv-rond input");
    if (!input) return;
    const rond = input.closest(".cv-rond");
    rond.querySelector(".cv-bulle")?.remove();
    const bulle = document.createElement("span");
    bulle.className = "cv-bulle";
    bulle.setAttribute("aria-hidden", "true");
    bulle.textContent = input.checked ? "Sur le CV" : "Retiré du CV";
    rond.append(bulle);
    bulle.addEventListener("animationend", () => bulle.remove());
    setTimeout(() => bulle.remove(), 1600); // au cas où l'animation ne se termine pas (onglet en arrière-plan)
  });

  const aller = id => {
    const carteCible = document.getElementById(id);
    if (!carteCible) return;
    // La carte visée s'ouvre ; celle que la frise avait ouverte avant se referme
    // (sans animation : sinon la page bouge pendant le défilement et on s'arrête au mauvais endroit)
    if (ouverteParFrise && ouverteParFrise !== carteCible && !ouverteParFrise.dataset.parMain) {
      ouverteParFrise.classList.add("sans-anim");
      ouvrir(ouverteParFrise, false);
      void ouverteParFrise.offsetHeight;
      ouverteParFrise.classList.remove("sans-anim");
    }
    if (!carteCible.dataset.parMain || !carteCible.classList.contains("is-ouvert")) {
      delete carteCible.dataset.parMain;
      ouvrir(carteCible, true);
      ouverteParFrise = carteCible;
    }
    carteCible.scrollIntoView({ block: "start", behavior: reduit.matches ? "auto" : "smooth" });
    document.querySelectorAll(".card.is-vise").forEach(c => c.classList.remove("is-vise"));
    void carteCible.offsetWidth; // relance l'animation si on revient sur la même carte
    carteCible.classList.add("is-vise");
  };

  // Souris : petit délai, pour ne pas faire défiler la page quand on ne fait que traverser la frise
  // La frise est-elle collée sous la barre du haut ? (grands écrans seulement)
  const estCollee = () => getComputedStyle(frise).position === "sticky"
    && frise.getBoundingClientRect().top <= parseFloat(getComputedStyle(frise).top) + 1;

  piste.addEventListener("pointerover", e => {
    const el = e.target.closest("[data-cible]");
    if (!el || e.pointerType !== "mouse" || el.dataset.cible === courant) return;
    courant = el.dataset.cible;
    marquer(courant);
    clearTimeout(attente);
    // Tant que la frise n'est pas encore collée en haut, le survol ne fait que mettre en évidence :
    // défiler la ferait remonter d'un coup et elle quitterait la souris. Le clic, lui, défile.
    if (!estCollee()) return;
    attente = setTimeout(() => aller(courant), 160);
  });
  piste.addEventListener("pointerleave", () => { clearTimeout(attente); courant = null; marquer(null); });
  // Toucher, clic, clavier : tout de suite
  piste.addEventListener("click", e => {
    const el = e.target.closest("[data-cible]");
    if (!el) return;
    clearTimeout(attente);
    courant = el.dataset.cible;
    marquer(courant);
    aller(courant);
  });
  piste.addEventListener("focusin", e => { const el = e.target.closest(".frise-nom"); if (el) marquer(el.dataset.cible); });
  piste.addEventListener("focusout", () => marquer(courant));

  dessiner();
  document.fonts.ready.then(dessiner);
  let image = 0;
  new ResizeObserver(() => { cancelAnimationFrame(image); image = requestAnimationFrame(dessiner); }).observe(defile);

  // Lien direct vers un élément (ex. #x-jgsi) : sa carte arrive ouverte
  const viseeParLien = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (viseeParLien?.classList.contains("card")) { ouvrir(viseeParLien, true); ouverteParFrise = viseeParLien; }

  CV.demarrerEtape();
})();
