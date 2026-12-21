# Quatre Tiges

Site vitrine d'un fleuriste fictif, **Quatre Tiges**, à Valombre. C'est un **projet de portfolio** : la boutique est fictive, rien n'y est vendu, et le formulaire de contact est une démonstration qui n'envoie rien.

Démo : https://nicolasdossantosdev.github.io/Portfolio_Fleuriste/ (adresse provisoire, à confirmer à la publication)

## Concept

« Les fleurs ont leur saison. Nous aussi. » Étienne, le fleuriste, ne vend que des fleurs de saison achetées à moins de 80 km. Le site présente le catalogue par saison, la boutique et les moyens de le contacter.

## Fonctionnalités

- Accueil avec les fleurs « En ce moment » (selon le mois courant) et un carrousel par saison.
- Catalogue de 32 fleurs, avec filtre par saison (printemps, été, automne, hiver).
- Fiche détaillée par fleur : période, prix, conseil d'entretien, crédit photo, fleur précédente et suivante.
- Page atelier (histoire, services, adresse, horaires) et page contact (formulaire de démonstration, adresse, horaires).
- Mentions légales et confidentialité.
- Page 404 adaptée à l'hébergement dans un sous-dossier.
- Responsive, navigation au clavier, `prefers-reduced-motion` respecté.
- Aucun cookie, aucun traceur, aucune ressource externe à l'exécution.

## Technologies

HTML, CSS et JavaScript natifs. Pas de framework, pas de dépendance, pas d'étape de build. Polices hébergées dans `polices/`.

## Structure

```
index.html            accueil
404.html              page d'erreur (GitHub Pages)
html/                 fleurs, fleur (fiche), atelier, contact, mentions-legales
css/style.css         styles
js/fleurs.js          données : saisons et catalogue de fleurs (mode d'emploi en tête de fichier)
js/site.js            comportement : carrousels, filtre, fiche, formulaire
images/               photos des fleurs (webp) et og.jpg (aperçu de partage, 1200 x 630)
polices/              Calistoga, Inter et leurs licences OFL
```

Le filtre et la fiche passent par le `#` de l'adresse (`fleurs.html#saison=hiver`, `fleur.html#id=pivoine`).

## Lancer le site

- Le plus simple : double-cliquer sur `index.html`.
- Ou avec un serveur statique, depuis ce dossier : `python -m http.server 8000`, puis ouvrir http://localhost:8000/.

La page `404.html` n'est utilisée que sur GitHub Pages : elle suppose que le site est servi sous `/Portfolio_Fleuriste/`.

## Mise en ligne et adresse du site

L'adresse du site (`https://nicolasdossantosdev.github.io/Portfolio_Fleuriste/`) est écrite à deux endroits : les balises Open Graph de chaque page publique (`og:url`, `og:image`) et le `<base href>` de `404.html`. À changer si l'adresse finale est différente.

## Crédits

### Photos

Photos de fleurs, crédits tels qu'ils figurent dans `js/fleurs.js` (aucune adresse source n'a été conservée) :

| Fichier | Crédit |
|---|---|
| `images/tulipe.webp` | Catia Climovich / Unsplash |
| `images/renoncule.webp` | Anya Chernykh / Unsplash |
| `images/pivoine.webp` | Katya Azimova / Unsplash |
| `images/muguet.webp` | Carina Maria / Unsplash |
| `images/narcisse.webp` | Heidi Samuelson / Unsplash |
| `images/jacinthe.webp` | Oscar Helgstrand / Unsplash |
| `images/lilas.webp` | Charlotte Coneybeer / Unsplash |
| `images/iris.webp` | James Morden / Unsplash |
| `images/tournesol.webp` | Paul Green / Unsplash |
| `images/lavande.webp` | Sarah Janes / Unsplash |
| `images/cosmos.webp` | Jei Lee / Unsplash |
| `images/hortensia.webp` | Winston Chen / Unsplash |
| `images/rose.webp` | Edward Howell / Unsplash |
| `images/zinnia.webp` | Rodrigo Saraiva / Unsplash |
| `images/pois-de-senteur.webp` | Natalie Kinnear / Unsplash |
| `images/delphinium.webp` | Takashi Miyazaki / Unsplash |
| `images/dahlia.webp` | Tsuyoshi Kozu / Unsplash |
| `images/chrysantheme.webp` | Araf Ibne Alam / Unsplash |
| `images/aster.webp` | Tadeusz Zachwieja / Unsplash |
| `images/amarante.webp` | Jamie Trinh / Unsplash |
| `images/rudbeckia.webp` | Tamaz Tokmadze / Unsplash |
| `images/celosie.webp` | Brian Cockley / Unsplash |
| `images/physalis.webp` | Nataliya Melnychuk / Unsplash |
| `images/sedum.webp` | Yuliia Dementsova / Unsplash |
| `images/hellebore.webp` | Sebastian Schuster / Unsplash |
| `images/amaryllis.webp` | Ray T / Unsplash |
| `images/mimosa.webp` | Reika Makes / Unsplash |
| `images/anemone.webp` | Sef B / Unsplash |
| `images/perce-neige.webp` | Aliona Zahrai / Unsplash |
| `images/camelia.webp` | MAK / Unsplash |
| `images/cyclamen.webp` | Alexander Burr / Unsplash |
| `images/hamamelis.webp` | Zoshua Colah / Unsplash |

`images/og.jpg` est un recadrage de `images/pivoine.webp`.

### Polices

- [Calistoga](https://github.com/SorkinType/Calistoga), titres. Licence SIL Open Font License 1.1 : `polices/OFL-Calistoga.txt`.
- [Inter](https://github.com/rsms/inter), texte. Licence SIL Open Font License 1.1 : `polices/OFL-Inter.txt`.

## Mention

Quatre Tiges est une **boutique fictive**. Site réalisé par Nicolas Dos Santos dans le cadre d'un **projet de portfolio**. © 2026 Nicolas Dos Santos. Tous droits réservés.
