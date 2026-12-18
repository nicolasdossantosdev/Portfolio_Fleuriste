/* © 2026 Nicolas Dos Santos. Tous droits réservés. */
// Comportement du site. Les données viennent de fleurs.js (chargé avant ce fichier).

const EMAIL = "bonjour@quatretiges.example";
const PHRASE_PORTFOLIO = "Ce site est un projet de portfolio, ce fleuriste n'existe pas.";
// L'accueil est à la racine, les autres pages dans html/ : on part de l'emplacement de ce script (js/) pour que les liens générés marchent des deux côtés.
const RACINE = new URL("../", document.currentScript.src).href;

function saisonDuMois(mois) {
  return saisons.find((s) => s.mois.includes(mois));
}

function el(balise, attributs, ...enfants) {
  const e = document.createElement(balise);
  for (const [nom, valeur] of Object.entries(attributs || {})) e.setAttribute(nom, valeur);
  e.append(...enfants);
  return e;
}

// Le filtre et la fiche passent après # (fleurs.html#saison=hiver, fleur.html#id=pivoine) et non après ? :
// certains serveurs (npx serve) redirigent fleur.html vers /fleur et perdent le ?, jamais le #.
function paramAdresse(nom) {
  return new URLSearchParams(location.hash.slice(1)).get(nom);
}
// Changer seulement le # ne recharge pas la page : on la reconstruit quand un filtre ou une autre fleur est choisi.
addEventListener("hashchange", () => {
  if (paramAdresse("saison") || paramAdresse("id")) location.reload();
});

function marquerPageCourante() {
  const page = location.pathname.split("/").pop() || "index.html";
  const cible = page === "fleur.html" ? "fleurs.html" : page;
  document.querySelectorAll(".nav a").forEach((a) => {
    if (a.pathname.split("/").pop() === cible) a.setAttribute("aria-current", "page");
  });
}

function pastilleSaison(saison, courante) {
  return el("span", { class: courante ? "badge badge-courant" : "badge" }, courante ? "Saison en cours" : saison.nom);
}

function carteFleur(fleur, prioritaire) {
  const photo = el("img", {
    class: "photo",
    src: RACINE + "images/" + fleur.photo,
    alt: fleur.nom + " (" + fleur.latin + ")",
    width: "1200",
    height: "1200",
  });
  if (!prioritaire) photo.setAttribute("loading", "lazy");
  return el("article", { class: "fleur" },
    el("a", { href: RACINE + "html/fleur.html#id=" + encodeURIComponent(fleur.id) },
      photo,
      el("div", { class: "fleur-corps" },
        el("h3", {}, fleur.nom),
        el("p", { class: "latin" }, fleur.latin),
        el("p", { class: "meta" }, fleur.periode),
        pastilleSaison(saisons.find((s) => s.id === fleur.saison)))));
}

const FLECHES = {
  precedent: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>',
  suivant: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg>',
};

// Rail de cartes qui défile nativement (snap, doigt, molette, clavier), avec deux boutons. Jamais de défilement automatique.
function carrousel(nom, liste, premierPrioritaire) {
  const rail = el("div", { class: "carrousel-rail" });
  liste.forEach((f, i) => rail.append(carteFleur(f, premierPrioritaire && i === 0)));

  const bouton = (sens, libelle) => {
    const b = el("button", { class: "carrousel-bouton carrousel-" + sens, type: "button", "aria-label": libelle });
    b.innerHTML = FLECHES[sens];
    return b;
  };
  const precedent = bouton("precedent", "Fleurs précédentes");
  const suivant = bouton("suivant", "Fleurs suivantes");

  const cadre = el("div", { class: "carrousel", role: "region", "aria-label": nom });
  const majBoutons = () => {
    // Tout tient à l'écran : les flèches ne servent à rien, on les cache.
    cadre.classList.toggle("sans-defilement", rail.scrollWidth <= rail.clientWidth + 1);
    precedent.disabled = rail.scrollLeft <= 1;
    suivant.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
    // Un bouton désactivé ne garde pas le focus : on le passe à l'autre.
    if (document.activeElement === precedent && precedent.disabled) suivant.focus();
    if (document.activeElement === suivant && suivant.disabled) precedent.focus();
  };
  precedent.addEventListener("click", () => rail.scrollBy({ left: -rail.clientWidth * 0.9 }));
  suivant.addEventListener("click", () => rail.scrollBy({ left: rail.clientWidth * 0.9 }));
  rail.addEventListener("scroll", majBoutons, { passive: true });
  // Le clavier : une carte qui prend le focus s'aligne au début du rail, sinon le snap la laisse à moitié cachée.
  rail.addEventListener("focusin", (e) => e.target.closest(".fleur").scrollIntoView({ block: "nearest", inline: "start" }));
  new ResizeObserver(majBoutons).observe(rail);

  cadre.append(precedent, rail, suivant);
  return cadre;
}

function sectionSaison(saison, enCours, premierPrioritaire) {
  const idTitre = "saison-" + saison.id;
  const tete = el("div", { class: "saison-tete" });
  if (enCours) tete.append(pastilleSaison(saison, true));
  tete.append(el("h2", { id: idTitre }, saison.nom), el("p", {}, saison.phrase));

  return el("section", { class: "saison", "aria-labelledby": idTitre },
    tete,
    carrousel("Fleurs " + saison.de, fleurs.filter((f) => f.saison === saison.id), premierPrioritaire),
    el("a", { class: "btn btn-contour lien-saison", href: RACINE + "html/fleurs.html#saison=" + saison.id }, "Voir les fleurs " + saison.de));
}

// Les fleurs de la boutique dont la période contient le mois courant. Rien à montrer : pas de section.
function sectionEnCeMoment(mois) {
  const disponibles = fleurs.filter((f) => f.mois.includes(mois));
  if (!disponibles.length) return null;
  const nomMois = new Intl.DateTimeFormat("fr", { month: "long" }).format(new Date(2000, mois - 1, 1));
  return el("section", { class: "saison", "aria-labelledby": "en-ce-moment" },
    el("div", { class: "saison-tete" },
      el("h2", { id: "en-ce-moment" }, "En ce moment"),
      el("p", {}, "Disponibles en " + nomMois + ".")),
    carrousel("Fleurs disponibles en " + nomMois, disponibles, true));
}

function construireAccueil() {
  const main = document.querySelector("main");
  const mois = new Date().getMonth() + 1;
  const courante = saisonDuMois(mois);

  const enCeMoment = sectionEnCeMoment(mois);
  if (enCeMoment) main.append(enCeMoment);

  // Saison en cours d'abord, puis les suivantes dans l'ordre du calendrier.
  const debut = saisons.indexOf(courante);
  const ordre = saisons.map((_, i) => saisons[(debut + i) % saisons.length]);
  ordre.forEach((s, i) => main.append(sectionSaison(s, i === 0, i === 0 && !enCeMoment)));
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
  const choisie = saisons.find((s) => s.id === paramAdresse("saison"));

  const filtres = el("nav", { class: "filtres", "aria-label": "Filtrer par saison" },
    el("a", { href: "fleurs.html", ...(choisie ? {} : { "aria-current": "true" }) }, "Toutes"),
    ...saisons.map((s) => el("a", { href: "fleurs.html#saison=" + s.id, ...(s === choisie ? { "aria-current": "true" } : {}) }, s.nom)));
  main.append(filtres);

  if (choisie) {
    majMeta("Fleurs " + choisie.de, "Les fleurs " + choisie.de + " chez Quatre Tiges : " + choisie.phrase);
    const liste = el("div", { class: "fleurs-saison" });
    fleurs.filter((f) => f.saison === choisie.id).forEach((f, i) => liste.append(carteFleur(f, i === 0)));
    main.append(liste.children.length ? liste : el("p", {}, "Aucune fleur de cette saison pour le moment."));
    return;
  }

  // Sans filtre : un groupe par saison.
  const groupes = saisons.filter((s) => fleurs.some((f) => f.saison === s.id)).map((s, i) => {
    const liste = el("div", { class: "fleurs-saison" });
    fleurs.filter((f) => f.saison === s.id).forEach((f, j) => liste.append(carteFleur(f, i === 0 && j === 0)));
    return el("section", { class: "groupe", "aria-labelledby": "groupe-" + s.id },
      el("h2", { id: "groupe-" + s.id }, s.nom), liste);
  });
  main.append(...groupes);
}

function construireFiche() {
  const main = document.querySelector("main");
  const i = fleurs.findIndex((f) => f.id === paramAdresse("id"));
  if (i < 0) {
    majMeta("Fleur introuvable", "Cette fleur n'existe pas dans le catalogue de Quatre Tiges.");
    main.append(el("h1", {}, "Fleur introuvable"),
      el("p", {}, "Nous n'avons pas trouvé cette fleur. Elle a peut-être quitté la vitrine."),
      el("p", {}, el("a", { class: "btn btn-contour", href: "fleurs.html" }, "Voir toutes les fleurs")));
    return;
  }
  const fleur = fleurs[i];
  const avant = fleurs[(i - 1 + fleurs.length) % fleurs.length];
  const apres = fleurs[(i + 1) % fleurs.length];
  majMeta(fleur.nom, fleur.nom + " (" + fleur.latin + ") : " + fleur.texte);

  const lien = (f, texte) => el("a", { href: "fleur.html#id=" + encodeURIComponent(f.id) }, texte);
  const infos = el("div", { class: "texte" },
    el("h1", {}, fleur.nom),
    el("p", { class: "latin" }, fleur.latin),
    pastilleSaison(saisons.find((s) => s.id === fleur.saison)),
    el("dl", {}, el("dt", {}, "Période"), el("dd", {}, fleur.periode), el("dt", {}, "Prix"), el("dd", {}, fleur.prix)),
    el("p", {}, fleur.texte),
    el("p", {}, el("strong", {}, "Conseil : "), fleur.conseil),
    el("a", { class: "btn", href: lienMail("Demande : " + fleur.nom) }, "Écrire à Étienne à propos de cette fleur"),
    el("p", { class: "note-demo" }, PHRASE_PORTFOLIO));
  if (fleur.credit) infos.append(el("p", { class: "credit" }, "Photo : " + fleur.credit));

  main.append(
    el("article", { class: "fiche" },
      el("img", { class: "photo", src: RACINE + "images/" + fleur.photo, alt: fleur.nom + " (" + fleur.latin + ")", width: "1200", height: "1200" }),
      infos),
    el("nav", { class: "voisines", "aria-label": "Autres fleurs" },
      lien(avant, "← " + avant.nom), lien(apres, apres.nom + " →")));
}

function construireContact() {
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

// Photo absente : une image transparente remplace l'icône cassée, l'aplat vert pâle (fond CSS) reste visible.
document.addEventListener("error", (e) => {
  if (e.target.matches && e.target.matches("img.photo")) e.target.src = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
}, true);

marquerPageCourante();
const pages = { accueil: construireAccueil, catalogue: construireCatalogue, fiche: construireFiche, contact: construireContact };
if (pages[document.body.dataset.page]) pages[document.body.dataset.page]();
