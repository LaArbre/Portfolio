# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Recruteurs et tuteurs d'alternance** qui découvrent Elio Spaeth : ils parcourent le site, gardent ce qui correspond à leur poste et repartent avec un CV d'une page.
- **Elio lui-même**, qui télécharge son CV depuis le site pour le déposer sur les sites d'emploi (Indeed, LinkedIn, Welcome to the Jungle…).
- **Les robots de lecture de CV** (ATS, import des sites d'emploi) : le PDF, qu'il vienne d'Elio ou d'un recruteur, doit être lu correctement par eux.

## Product Purpose

Portfolio « CV à la carte » d'Elio Spaeth, développeur back-end junior (BTS SIO SLAM), qui cherche une alternance pour sa licence Informatique parcours Cybersécurité au CNAM. Le visiteur traverse cinq étapes (Profil, Compétences, Parcours, Projets, Votre CV) et choisit ce qui va sur le CV. Réussite : un CV d'une page, juste et lisible, que le recruteur garde et que les robots savent lire.

## Positioning

Le CV se construit pendant la visite, à partir des choix du recruteur : un portfolio ordinaire montre tout, celui-ci rend un document adapté au poste.

## Operating Context

- Le PDF sort de l'impression du navigateur (« Enregistrer au format PDF »), depuis la page Votre CV.
- Un lien partageable garde une sélection donnée.
- Le même CV sert à deux usages : lu par un humain, et déposé sur des sites d'emploi qui l'analysent automatiquement.

## Capabilities and Constraints

- Site statique (HTML, CSS, JavaScript sans build), publié sur GitHub Pages depuis la branche `main`.
- Politique de sécurité stricte : aucune ressource externe, pas de style en ligne, `connect-src 'none'`. Polices et bibliothèques hébergées sur le site.
- Toutes les données viennent de `commun/data/*.js` ; chaque élément peut être sur le CV ou non.
- Le CV tient sur une page A4, garde le QR code du site, le bandeau sombre et l'option « détail des missions et projets ».
- Deux rendus du CV à partir des mêmes données : la version mise en page (par défaut) et une version pour les robots, choisie près du bouton de téléchargement.

## Brand Commitments

- Palette actuelle (fond sombre chaud, accent orange) gardée par choix d'Elio.
- Polices : Schibsted Grotesk (titres) et Hanken Grotesk (texte).
- Le site ne doit pas avoir l'air fait par une IA : pas de tirets longs, pas de « & », pas de libellés en capitales espacées, pas de formules marketing.
- Ton chaleureux, à la première personne, sans marketing.

## Evidence on Hand

- Parcours, projets et compétences réels dans `commun/data/` (stages TechAlchemy, JGSI, MD6 ; BTS SIO ; dépôts GitHub laarbre).
- Pas de diplômes en ligne pour l'instant (`certificat: null`), pas de captures de projets (`image: null`), pas de témoignages : ne rien inventer.
- Ne jamais publier de relevés de notes ; ne pas nommer de personnes privées chez les clients.

## Product Principles

1. Chaque élément du CV est vrai et vérifiable ; rien n'est inventé pour remplir.
2. Le document doit être lu correctement par un humain comme par un robot.
3. Le recruteur décide de ce qui compte ; le site l'aide à choisir vite.
4. La sobriété et la précision priment sur l'effet.
