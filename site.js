// Comportement du site. Les données viennent de fleurs.js (chargé avant ce fichier).

const FLEURS_PAR_SAISON_ACCUEIL = 3;
const EMAIL = "bonjour@quatretiges.example";
const PHRASE_PORTFOLIO = "Ce site est un projet de portfolio, cette fleuriste n'existe pas.";

// Une section de tige : départ et arrivée au même x pour que les sections se raccordent.
const TIGE = `<svg class="tige" viewBox="0 0 80 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path class="tige-tronc" pathLength="1" d="M40 0 C8 140 72 260 40 400 S8 640 40 800 S72 920 40 1000"/>
  <circle class="noeud" cx="40" cy="0" r="8"/>
  <g transform="translate(40 400)"><path class="feuille feuille-d" d="M0 0 C6-14 22-22 34-20 C30-8 16 2 0 0Z"/></g>
  <g transform="translate(40 800)"><path class="feuille feuille-g" d="M0 0 C-6-14-22-22-34-20 C-30-8-16 2 0 0Z"/></g>
</svg>`;

const FLEUR_FINALE = `<svg class="fleur-finale" viewBox="-20 -20 40 40" aria-hidden="true" focusable="false">
  <circle cx="0" cy="-10" r="8"/><circle cx="9.5" cy="-3" r="8"/><circle cx="6" cy="8" r="8"/>
  <circle cx="-6" cy="8" r="8"/><circle cx="-9.5" cy="-3" r="8"/><circle cx="0" cy="0" r="5"/>
</svg>`;

function saisonDuMois(mois) {
  return saisons.find((s) => s.mois.includes(mois));
}

function el(balise, attributs, ...enfants) {
  const e = document.createElement(balise);
  for (const [nom, valeur] of Object.entries(attributs || {})) e.setAttribute(nom, valeur);
  e.append(...enfants);
  return e;
}

// Chaque section fond vers la suivante ; la dernière fond vers le fond du pied de page (saison de <body>).
function fondreVers(sections, saisonFinale) {
  sections.forEach((s, i) => {
    s.dataset.suivante = i + 1 < sections.length ? sections[i + 1].dataset.saison : saisonFinale;
  });
}

function marquerPageCourante() {
  const page = location.pathname.split("/").pop() || "index.html";
  const cible = page === "fleur.html" ? "fleurs.html" : page;
  document.querySelectorAll(".nav a").forEach((a) => {
    if (a.getAttribute("href") === cible) a.setAttribute("aria-current", "page");
  });
}

function carteFleur(fleur, prioritaire) {
  const photo = el("img", {
    class: "photo",
    src: "images/" + fleur.photo,
    alt: fleur.nom + " (" + fleur.latin + ")",
    width: "1200",
    height: "1200",
  });
  if (!prioritaire) photo.setAttribute("loading", "lazy");
  return el("article", { class: "fleur" },
    el("a", { href: "fleur.html?id=" + encodeURIComponent(fleur.id) },
      photo,
      el("h3", {}, fleur.nom),
      el("p", { class: "latin" }, fleur.latin),
      el("p", { class: "meta" }, fleur.periode)));
}

function sectionSaison(saison, enCours) {
  const idTitre = "saison-" + saison.id;
  const tete = el("div", { class: "saison-tete" });
  if (enCours) tete.append(el("p", { class: "etiquette" }, "Saison en cours"));
  tete.append(el("h2", { id: idTitre }, saison.nom), el("p", {}, saison.phrase));

  const liste = el("div", { class: "fleurs-saison" });
  fleurs
    .filter((f) => f.saison === saison.id)
    .slice(0, FLEURS_PAR_SAISON_ACCUEIL)
    .forEach((f, i) => liste.append(carteFleur(f, enCours && i === 0)));

  return el("section", { class: "saison avec-tige", "data-saison": saison.id, "aria-labelledby": idTitre },
    tete,
    liste,
    el("a", { class: "lien-saison", href: "fleurs.html?saison=" + saison.id }, "Voir les fleurs " + saison.de));
}

function construireAccueil() {
  const main = document.querySelector("main");
  const courante = saisonDuMois(new Date().getMonth() + 1);
  document.body.dataset.saison = courante.id;

  // Saison en cours d'abord, puis les suivantes dans l'ordre du calendrier.
  const debut = saisons.indexOf(courante);
  const ordre = saisons.map((_, i) => saisons[(debut + i) % saisons.length]);
  ordre.forEach((s, i) => main.append(sectionSaison(s, i === 0)));

  fondreVers(main.querySelectorAll(".saison"), courante.id);

  main.querySelectorAll(".avec-tige").forEach((bloc) => bloc.insertAdjacentHTML("afterbegin", TIGE));
  main.lastElementChild.insertAdjacentHTML("beforeend", FLEUR_FINALE);
}

function lienMail(objet) {
  return "mailto:" + EMAIL + "?subject=" + encodeURIComponent(objet) + "&body=" + encodeURIComponent(PHRASE_PORTFOLIO + "\n\n");
}

function majMeta(titre, description) {
  document.title = titre + " | Quatre Tiges";
  document.querySelector('meta[name="description"]').setAttribute("content", description);
}

function construireCatalogue() {
  const main = document.querySelector("main");
  const choisie = saisons.find((s) => s.id === new URLSearchParams(location.search).get("saison"));

  const filtres = el("nav", { class: "filtres", "aria-label": "Filtrer par saison" },
    el("a", { href: "fleurs.html", ...(choisie ? {} : { "aria-current": "true" }) }, "Toutes"),
    ...saisons.map((s) => el("a", { href: "fleurs.html?saison=" + s.id, ...(s === choisie ? { "aria-current": "true" } : {}) }, s.nom)));
  main.append(filtres);

  if (choisie) {
    document.body.dataset.saison = choisie.id;
    majMeta("Fleurs " + choisie.de, "Les fleurs " + choisie.de + " chez Quatre Tiges : " + choisie.phrase);
    const liste = el("div", { class: "fleurs-saison" });
    fleurs.filter((f) => f.saison === choisie.id).forEach((f, i) => liste.append(carteFleur(f, i === 0)));
    main.append(liste.children.length ? liste : el("p", {}, "Aucune fleur de cette saison pour le moment."));
    return;
  }

  // Sans filtre : un groupe par saison, chacun avec son ambiance ; la page prend celle du premier.
  const groupes = saisons.filter((s) => fleurs.some((f) => f.saison === s.id)).map((s, i) => {
    const liste = el("div", { class: "fleurs-saison" });
    fleurs.filter((f) => f.saison === s.id).forEach((f, j) => liste.append(carteFleur(f, i === 0 && j === 0)));
    return el("section", { class: "groupe", "data-saison": s.id, "aria-labelledby": "groupe-" + s.id },
      el("h2", { id: "groupe-" + s.id }, s.nom), liste);
  });
  document.body.dataset.saison = groupes[0].dataset.saison;
  main.append(...groupes);
  fondreVers(groupes, document.body.dataset.saison);
}

function construireFiche() {
  const main = document.querySelector("main");
  const i = fleurs.findIndex((f) => f.id === new URLSearchParams(location.search).get("id"));
  if (i < 0) {
    ambianceDuMois();
    majMeta("Fleur introuvable", "Cette fleur n'existe pas dans le catalogue de Quatre Tiges.");
    main.append(el("h1", {}, "Fleur introuvable"),
      el("p", {}, "Nous n'avons pas trouvé cette fleur. Elle a peut-être quitté la vitrine."),
      el("p", {}, el("a", { href: "fleurs.html" }, "Voir toutes les fleurs")));
    return;
  }
  const fleur = fleurs[i];
  const avant = fleurs[(i - 1 + fleurs.length) % fleurs.length];
  const apres = fleurs[(i + 1) % fleurs.length];
  document.body.dataset.saison = fleur.saison;
  majMeta(fleur.nom, fleur.nom + " (" + fleur.latin + ") : " + fleur.texte);

  const lien = (f, texte) => el("a", { href: "fleur.html?id=" + encodeURIComponent(f.id) }, texte);
  const infos = el("div", { class: "texte" },
    el("h1", {}, fleur.nom),
    el("p", { class: "latin" }, fleur.latin),
    el("dl", {}, el("dt", {}, "Période"), el("dd", {}, fleur.periode), el("dt", {}, "Prix"), el("dd", {}, fleur.prix)),
    el("p", {}, fleur.texte),
    el("p", {}, el("strong", {}, "Conseil : "), fleur.conseil),
    el("a", { class: "btn", href: lienMail("Demande : " + fleur.nom) }, "Écrire à Élise à propos de cette fleur"),
    el("p", { class: "note-demo" }, PHRASE_PORTFOLIO));
  if (fleur.credit) infos.append(el("p", { class: "credit" }, "Photo : " + fleur.credit));

  main.append(
    el("article", { class: "fiche" },
      el("img", { class: "photo", src: "images/" + fleur.photo, alt: fleur.nom + " (" + fleur.latin + ")", width: "1200", height: "1200" }),
      infos),
    el("nav", { class: "voisines", "aria-label": "Autres fleurs" },
      lien(avant, "← " + avant.nom), lien(apres, apres.nom + " →")));
}

function ambianceDuMois() {
  document.body.dataset.saison = saisonDuMois(new Date().getMonth() + 1).id;
}

function construireContact() {
  ambianceDuMois();
  document.querySelector(".btn-mail").setAttribute("href", lienMail("Demande"));
  const choix = document.querySelector("#fleur");
  fleurs.forEach((f) => choix.append(el("option", { value: f.id }, f.nom)));

  const retour = document.querySelector("#retour");
  document.querySelector(".formulaire").addEventListener("submit", (e) => {
    e.preventDefault();
    retour.textContent = "Démonstration terminée. Aucun message n'a été envoyé.";
    retour.classList.add("confirmation");
  });
}

// Photo absente : une image transparente remplace l'icône cassée, l'aplat d'accent (fond CSS) reste visible.
document.addEventListener("error", (e) => {
  if (e.target.matches && e.target.matches("img.photo")) e.target.src = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
}, true);

marquerPageCourante();
const pages = { accueil: construireAccueil, catalogue: construireCatalogue, fiche: construireFiche, atelier: ambianceDuMois, contact: construireContact };
if (pages[document.body.dataset.page]) pages[document.body.dataset.page]();
