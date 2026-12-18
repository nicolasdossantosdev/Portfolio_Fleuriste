/*
  MODE D'EMPLOI : modifier les fleurs
  ------------------------------------
  Tout le catalogue vient de ce fichier et du dossier images/. Aucun autre fichier à toucher.

  AJOUTER une fleur : copier une ligne du tableau « fleurs » et changer ses champs.
  RETIRER une fleur : supprimer sa ligne (et, si on veut, son image).
  MODIFIER : changer le texte du champ voulu.
  ORDRE : l'ordre du tableau est l'ordre d'affichage (dans chaque saison, et pour « précédente / suivante »).

  Champs d'une fleur
    id       identifiant unique, en minuscules, sans accent ni espace. Sert dans l'adresse
             fleur.html?id=pivoine et pour retrouver la fleur.
    nom      nom affiché.
    latin    nom latin, affiché sous le nom.
    saison   "printemps", "ete", "automne" ou "hiver" (sans accent). Détermine l'ambiance de couleurs.
    periode  période de floraison, en toutes lettres.
    prix     prix affiché tel quel, unité comprise.
    photo    nom du fichier dans images/ (webp, 1200 px de large au plus, carré de préférence).
    credit   auteur de la photo, au format « Prénom Nom / Unsplash ». Ne jamais l'inventer :
             le recopier depuis la page de la photo. Laisser "" si la photo est de vous.
    texte    présentation courte.
    conseil  conseil d'entretien (à mentionner : toxicité éventuelle).

  Si le fichier de photo est absent, la page affiche un aplat de la couleur d'accent de la saison.

  Le tableau « saisons » règle les quatre ambiances (les couleurs sont dans style.css) :
  `mois` donne les mois (1 = janvier) qui font une saison ; la page d'accueil commence par
  la saison du mois en cours. Chaque mois doit appartenir à une seule saison.
*/

const saisons = [
  { id: "printemps", nom: "Printemps", de: "du printemps", mois: [3, 4, 5], phrase: "Tout recommence, et tout est fragile." },
  { id: "ete", nom: "Été", de: "de l'été", mois: [6, 7, 8], phrase: "Des tiges hautes, des couleurs qui ne s'excusent pas." },
  { id: "automne", nom: "Automne", de: "de l'automne", mois: [9, 10, 11], phrase: "Le jardin s'éteint doucement, les bouquets s'allument." },
  { id: "hiver", nom: "Hiver", de: "de l'hiver", mois: [12, 1, 2], phrase: "Peu de fleurs, mais elles ont du caractère." }
];

const fleurs = [
  { id: "tulipe", nom: "Tulipe", latin: "Tulipa", saison: "printemps", periode: "mars à mai", prix: "12 € la botte de 10", photo: "tulipe.webp", credit: "Catia Climovich / Unsplash", texte: "Elle continue de pousser dans le vase et se penche vers la lumière. Un bouquet qui change chaque jour.", conseil: "Peu d'eau, bien froide, loin des fruits mûrs." },
  { id: "renoncule", nom: "Renoncule", latin: "Ranunculus asiaticus", saison: "printemps", periode: "mars à mai", prix: "14 € la botte de 10", photo: "renoncule.webp", credit: "Anya Chernykh / Unsplash", texte: "Des dizaines de pétales fins comme du papier, serrés les uns contre les autres.", conseil: "Quelques centimètres d'eau suffisent : sa tige est fragile." },
  { id: "pivoine", nom: "Pivoine", latin: "Paeonia lactiflora", saison: "printemps", periode: "mai à juin", prix: "18 € les 5 tiges", photo: "pivoine.webp", credit: "Katya Azimova / Unsplash", texte: "Un bouton rond comme une bille, puis une fleur large comme la main. Elle ne reste que quelques semaines.", conseil: "Choisissez-la en bouton souple, elle s'ouvrira chez vous." },
  { id: "muguet", nom: "Muguet", latin: "Convallaria majalis", saison: "printemps", periode: "fin avril à mai", prix: "3 € le brin", photo: "muguet.webp", credit: "Carina Maria / Unsplash", texte: "Treize clochettes si vous avez de la chance, et un parfum qui remplit la pièce.", conseil: "Toxique si ingéré, eau du vase comprise : hors de portée des enfants et des animaux." },

  { id: "tournesol", nom: "Tournesol", latin: "Helianthus annuus", saison: "ete", periode: "juillet à septembre", prix: "4 € la tige", photo: "tournesol.webp", credit: "Paul Green / Unsplash", texte: "Une seule tige suffit à changer une cuisine.", conseil: "Grand buveur : vérifiez le niveau d'eau tous les jours." },
  { id: "lavande", nom: "Lavande", latin: "Lavandula angustifolia", saison: "ete", periode: "juin à août", prix: "9 € le bouquet", photo: "lavande.webp", credit: "Sarah Janes / Unsplash", texte: "Fraîche en juillet, sèche tout l'hiver. Le bouquet qui dure le plus longtemps de la boutique.", conseil: "Pour la sécher, suspendez-la tête en bas dans le noir." },
  { id: "cosmos", nom: "Cosmos", latin: "Cosmos bipinnatus", saison: "ete", periode: "juillet à octobre", prix: "10 € la botte", photo: "cosmos.webp", credit: "Jei Lee / Unsplash", texte: "Léger, un peu sauvage, toujours en mouvement. Il donne de l'air aux bouquets.", conseil: "Retirez les fleurs fanées, les boutons suivants s'ouvriront." },
  { id: "hortensia", nom: "Hortensia", latin: "Hydrangea macrophylla", saison: "ete", periode: "juin à septembre", prix: "7 € la tige", photo: "hortensia.webp", credit: "Winston Chen / Unsplash", texte: "Une tête ronde qui passe du bleu au rose selon la terre où elle a poussé.", conseil: "S'il fane, plongez la tête une heure dans l'eau fraîche." },

  { id: "dahlia", nom: "Dahlia", latin: "Dahlia", saison: "automne", periode: "août à octobre", prix: "15 € les 5 tiges", photo: "dahlia.webp", credit: "Tsuyoshi Kozu / Unsplash", texte: "Une géométrie parfaite, dans toutes les couleurs sauf le bleu.", conseil: "Achetez-le déjà ouvert : il ne s'ouvre presque plus une fois coupé." },
  { id: "chrysantheme", nom: "Chrysanthème", latin: "Chrysanthemum morifolium", saison: "automne", periode: "septembre à novembre", prix: "13 € la botte", photo: "chrysantheme.webp", credit: "Araf Ibne Alam / Unsplash", texte: "Fleur de fête au Japon, il mérite mieux que les cimetières. Essayez-le en bouquet rond.", conseil: "Eau changée tous les trois jours, il peut tenir deux semaines." },
  { id: "aster", nom: "Aster", latin: "Symphyotrichum novi-belgii", saison: "automne", periode: "septembre à octobre", prix: "9 € la botte", photo: "aster.webp", credit: "Tadeusz Zachwieja / Unsplash", texte: "Une nuée de petites étoiles violettes quand le jardin commence à s'éteindre.", conseil: "Retirez toutes les feuilles situées sous le niveau de l'eau." },
  { id: "amarante", nom: "Amarante", latin: "Amaranthus caudatus", saison: "automne", periode: "août à octobre", prix: "6 € la tige", photo: "amarante.webp", credit: "Jamie Trinh / Unsplash", texte: "De longues cascades pourpres qui débordent du vase.", conseil: "Se sèche très bien, suspendue tête en bas." },

  { id: "hellebore", nom: "Hellébore", latin: "Helleborus niger", saison: "hiver", periode: "décembre à mars", prix: "12 € le pot", photo: "hellebore.webp", credit: "Sebastian Schuster / Unsplash", texte: "La rose de Noël fleurit quand plus rien ne fleurit, parfois sous la neige.", conseil: "Toxique si ingéré : hors de portée des enfants et des animaux." },
  { id: "amaryllis", nom: "Amaryllis", latin: "Hippeastrum", saison: "hiver", periode: "novembre à février", prix: "9 € la tige", photo: "amaryllis.webp", credit: "Ray T / Unsplash", texte: "Une tige nue, puis quatre trompettes rouges. Le théâtre de décembre.", conseil: "Tige creuse et fleur lourde : prenez un vase haut et stable." },
  { id: "mimosa", nom: "Mimosa", latin: "Acacia dealbata", saison: "hiver", periode: "janvier à mars", prix: "11 € la branche", photo: "mimosa.webp", credit: "Reika Makes / Unsplash", texte: "Du soleil en petites boules, au moment où on en a le plus besoin.", conseil: "Il craint l'air sec : éloignez-le du radiateur." },
  { id: "anemone", nom: "Anémone", latin: "Anemone coronaria", saison: "hiver", periode: "janvier à avril", prix: "13 € la botte de 10", photo: "anemone.webp", credit: "Sef B / Unsplash", texte: "Un cœur noir, des pétales francs. Elle se ferme le soir et se rouvre le matin.", conseil: "Coupez les tiges en biais et changez l'eau souvent." }
];
