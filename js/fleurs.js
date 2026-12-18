/* © 2026 Nicolas Dos Santos. Tous droits réservés. */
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
             fleur.html#id=pivoine et pour retrouver la fleur.
    nom      nom affiché.
    latin    nom latin, affiché sous le nom.
    saison   "printemps", "ete", "automne" ou "hiver" (sans accent). Sert au filtre du catalogue et au regroupement par saison.
    periode  période de floraison, en toutes lettres.
    mois     numéros des mois de la période (1 = janvier), dans l'ordre : « décembre à mars » donne [12, 1, 2, 3].
             Il doit correspondre exactement à « periode » : la section « En ce moment » de l'accueil s'en sert.
    prix     prix affiché tel quel, unité comprise.
    photo    nom du fichier dans images/ (webp, 1200 px de large au plus, carré de préférence).
    credit   auteur de la photo, au format « Prénom Nom / Unsplash ». Ne jamais l'inventer :
             le recopier depuis la page de la photo. Laisser "" si la photo est de vous.
    texte    présentation courte.
    conseil  conseil d'entretien (à mentionner : toxicité éventuelle).

  Si le fichier de photo est absent, la page affiche un aplat vert pâle à la place.

  Le tableau « saisons » liste les quatre saisons :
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
  { id: "tulipe", nom: "Tulipe", latin: "Tulipa", saison: "printemps", periode: "mars à mai", mois: [3, 4, 5], prix: "12 € la botte de 10", photo: "tulipe.webp", credit: "Catia Climovich / Unsplash", texte: "Elle continue de pousser dans le vase et se penche vers la lumière. Un bouquet qui change chaque jour.", conseil: "Peu d'eau, bien froide, loin des fruits mûrs." },
  { id: "renoncule", nom: "Renoncule", latin: "Ranunculus asiaticus", saison: "printemps", periode: "mars à mai", mois: [3, 4, 5], prix: "14 € la botte de 10", photo: "renoncule.webp", credit: "Anya Chernykh / Unsplash", texte: "Des dizaines de pétales fins comme du papier, serrés les uns contre les autres.", conseil: "Quelques centimètres d'eau suffisent : sa tige est fragile." },
  { id: "pivoine", nom: "Pivoine", latin: "Paeonia lactiflora", saison: "printemps", periode: "mai à juin", mois: [5, 6], prix: "18 € les 5 tiges", photo: "pivoine.webp", credit: "Katya Azimova / Unsplash", texte: "Un bouton rond comme une bille, puis une fleur large comme la main. Elle ne reste que quelques semaines.", conseil: "Choisissez-la en bouton souple, elle s'ouvrira chez vous." },
  { id: "muguet", nom: "Muguet", latin: "Convallaria majalis", saison: "printemps", periode: "fin avril à mai", mois: [4, 5], prix: "3 € le brin", photo: "muguet.webp", credit: "Carina Maria / Unsplash", texte: "Treize clochettes si vous avez de la chance, et un parfum qui remplit la pièce.", conseil: "Toxique si ingéré, eau du vase comprise : hors de portée des enfants et des animaux." },
  { id: "narcisse", nom: "Narcisse", latin: "Narcissus pseudonarcissus", saison: "printemps", periode: "mars à avril", mois: [3, 4], prix: "8 € la botte de 10", photo: "narcisse.webp", credit: "Heidi Samuelson / Unsplash", texte: "Une trompette jaune sur une tige nue, la première couleur franche de l'année.", conseil: "Toxique si ingéré. Sa sève abîme les autres fleurs : laissez-la tremper seule quelques heures, sans la recouper, avant de l'ajouter à un bouquet." },
  { id: "jacinthe", nom: "Jacinthe", latin: "Hyacinthus orientalis", saison: "printemps", periode: "mars à avril", mois: [3, 4], prix: "9 € les 3 tiges", photo: "jacinthe.webp", credit: "Oscar Helgstrand / Unsplash", texte: "Une grappe serrée de clochettes, et un parfum qu'on sent depuis l'entrée.", conseil: "Toxique si ingérée, et sa sève peut irriter la peau : hors de portée des enfants et des animaux." },
  { id: "lilas", nom: "Lilas", latin: "Syringa vulgaris", saison: "printemps", periode: "avril à mai", mois: [4, 5], prix: "8 € la branche", photo: "lilas.webp", credit: "Charlotte Coneybeer / Unsplash", texte: "Des grappes denses au parfum poudré, qui ne durent que quelques jours.", conseil: "Retirez les feuilles, fendez le bas de la tige et mettez-le dans de l'eau tiède." },
  { id: "iris", nom: "Iris", latin: "Iris germanica", saison: "printemps", periode: "mai à juin", mois: [5, 6], prix: "10 € les 5 tiges", photo: "iris.webp", credit: "James Morden / Unsplash", texte: "Trois pétales dressés, trois qui retombent : une fleur qui a l'air dessinée.", conseil: "Achetez-le en bouton coloré, il s'ouvre en un jour ou deux. Toxique si ingéré : hors de portée des enfants et des animaux." },

  { id: "tournesol", nom: "Tournesol", latin: "Helianthus annuus", saison: "ete", periode: "juillet à septembre", mois: [7, 8, 9], prix: "4 € la tige", photo: "tournesol.webp", credit: "Paul Green / Unsplash", texte: "Une seule tige suffit à changer une cuisine.", conseil: "Grand buveur : vérifiez le niveau d'eau tous les jours." },
  { id: "lavande", nom: "Lavande", latin: "Lavandula angustifolia", saison: "ete", periode: "juin à août", mois: [6, 7, 8], prix: "9 € le bouquet", photo: "lavande.webp", credit: "Sarah Janes / Unsplash", texte: "Fraîche en juillet, sèche tout l'hiver. Le bouquet qui dure le plus longtemps de la boutique.", conseil: "Pour la sécher, suspendez-la tête en bas dans le noir." },
  { id: "cosmos", nom: "Cosmos", latin: "Cosmos bipinnatus", saison: "ete", periode: "juillet à octobre", mois: [7, 8, 9, 10], prix: "10 € la botte", photo: "cosmos.webp", credit: "Jei Lee / Unsplash", texte: "Léger, un peu sauvage, toujours en mouvement. Il donne de l'air aux bouquets.", conseil: "Retirez les fleurs fanées, les boutons suivants s'ouvriront." },
  { id: "hortensia", nom: "Hortensia", latin: "Hydrangea macrophylla", saison: "ete", periode: "juin à septembre", mois: [6, 7, 8, 9], prix: "7 € la tige", photo: "hortensia.webp", credit: "Winston Chen / Unsplash", texte: "Une tête ronde qui passe du bleu au rose selon la terre où elle a poussé.", conseil: "S'il fane, plongez la tête une heure dans l'eau fraîche." },
  { id: "rose", nom: "Rose", latin: "Rosa", saison: "ete", periode: "juin à octobre", mois: [6, 7, 8, 9, 10], prix: "14 € les 5 tiges", photo: "rose.webp", credit: "Edward Howell / Unsplash", texte: "Des variétés parfumées, cultivées à moins de 80 km, qui ouvrent leur cœur en deux jours.", conseil: "Recoupez les tiges en biais, retirez les feuilles qui trempent et changez l'eau tous les deux jours." },
  { id: "zinnia", nom: "Zinnia", latin: "Zinnia elegans", saison: "ete", periode: "juillet à octobre", mois: [7, 8, 9, 10], prix: "8 € la botte", photo: "zinnia.webp", credit: "Rodrigo Saraiva / Unsplash", texte: "Une fleur de jardin de campagne, aux couleurs vives, qui tient bien en vase.", conseil: "Changez l'eau tous les deux jours : sa tige creuse pourrit vite dans une eau trouble." },
  { id: "pois-de-senteur", nom: "Pois de senteur", latin: "Lathyrus odoratus", saison: "ete", periode: "juin à août", mois: [6, 7, 8], prix: "7 € la botte", photo: "pois-de-senteur.webp", credit: "Natalie Kinnear / Unsplash", texte: "Des fleurs froissées comme du papier de soie, et un parfum sucré.", conseil: "Toxique si ingéré, graines et gousses comprises. Gardez-le au frais et retirez les fleurs fanées." },
  { id: "delphinium", nom: "Delphinium", latin: "Delphinium elatum", saison: "ete", periode: "juin à août", mois: [6, 7, 8], prix: "12 € les 3 tiges", photo: "delphinium.webp", credit: "Takashi Miyazaki / Unsplash", texte: "De hautes flèches bleues pour le fond des grands bouquets.", conseil: "Toxique si ingéré, feuilles et fleurs comprises. Il se couche facilement : calez-le dans un vase haut." },

  { id: "dahlia", nom: "Dahlia", latin: "Dahlia", saison: "automne", periode: "août à octobre", mois: [8, 9, 10], prix: "15 € les 5 tiges", photo: "dahlia.webp", credit: "Tsuyoshi Kozu / Unsplash", texte: "Une géométrie parfaite, dans toutes les couleurs sauf le bleu.", conseil: "Achetez-le déjà ouvert : il ne s'ouvre presque plus une fois coupé." },
  { id: "chrysantheme", nom: "Chrysanthème", latin: "Chrysanthemum morifolium", saison: "automne", periode: "septembre à novembre", mois: [9, 10, 11], prix: "13 € la botte", photo: "chrysantheme.webp", credit: "Araf Ibne Alam / Unsplash", texte: "Fleur de fête au Japon, il mérite mieux que les cimetières. Essayez-le en bouquet rond.", conseil: "Eau changée tous les trois jours, il peut tenir deux semaines." },
  { id: "aster", nom: "Aster", latin: "Symphyotrichum novi-belgii", saison: "automne", periode: "septembre à octobre", mois: [9, 10], prix: "9 € la botte", photo: "aster.webp", credit: "Tadeusz Zachwieja / Unsplash", texte: "Une nuée de petites étoiles violettes quand le jardin commence à s'éteindre.", conseil: "Retirez toutes les feuilles situées sous le niveau de l'eau." },
  { id: "amarante", nom: "Amarante", latin: "Amaranthus caudatus", saison: "automne", periode: "août à octobre", mois: [8, 9, 10], prix: "6 € la tige", photo: "amarante.webp", credit: "Jamie Trinh / Unsplash", texte: "De longues cascades pourpres qui débordent du vase.", conseil: "Se sèche très bien, suspendue tête en bas." },
  { id: "rudbeckia", nom: "Rudbeckia", latin: "Rudbeckia hirta", saison: "automne", periode: "juillet à octobre", mois: [7, 8, 9, 10], prix: "8 € la botte", photo: "rudbeckia.webp", credit: "Tamaz Tokmadze / Unsplash", texte: "Un cœur brun, des rayons dorés : la marguerite des derniers beaux jours.", conseil: "Coupez les tiges en biais et retirez les feuilles sous l'eau ; elle tient une bonne semaine." },
  { id: "celosie", nom: "Célosie", latin: "Celosia argentea", saison: "automne", periode: "août à octobre", mois: [8, 9, 10], prix: "6 € la tige", photo: "celosie.webp", credit: "Brian Cockley / Unsplash", texte: "Une flamme de velours rose ou rouge, qui garde sa forme même séchée.", conseil: "Se sèche très bien, tête en bas et à l'ombre. En vase, changez l'eau tous les trois jours." },
  { id: "physalis", nom: "Physalis (amour-en-cage)", latin: "Physalis alkekengi", saison: "automne", periode: "septembre à novembre", mois: [9, 10, 11], prix: "6 € la branche", photo: "physalis.webp", credit: "Nataliya Melnychuk / Unsplash", texte: "Des lanternes orange en papier fin, qui brillent encore quand le jardin est nu.", conseil: "Plante toxique si ingérée : hors de portée des enfants et des animaux. Elle sèche seule, dans un vase sans eau." },
  { id: "sedum", nom: "Sédum", latin: "Hylotelephium spectabile", saison: "automne", periode: "septembre à novembre", mois: [9, 10, 11], prix: "9 € la botte", photo: "sedum.webp", credit: "Yuliia Dementsova / Unsplash", texte: "Des ombelles roses qui virent au rouille, sur des tiges charnues.", conseil: "Peu d'eau suffit : il tient plus de deux semaines et se garde ensuite en fleur séchée." },

  { id: "hellebore", nom: "Hellébore", latin: "Helleborus niger", saison: "hiver", periode: "décembre à mars", mois: [12, 1, 2, 3], prix: "12 € le pot", photo: "hellebore.webp", credit: "Sebastian Schuster / Unsplash", texte: "La rose de Noël fleurit quand plus rien ne fleurit, parfois sous la neige.", conseil: "Toxique si ingéré : hors de portée des enfants et des animaux." },
  { id: "amaryllis", nom: "Amaryllis", latin: "Hippeastrum", saison: "hiver", periode: "novembre à février", mois: [11, 12, 1, 2], prix: "9 € la tige", photo: "amaryllis.webp", credit: "Ray T / Unsplash", texte: "Une tige nue, puis quatre trompettes rouges. Le théâtre de décembre.", conseil: "Tige creuse et fleur lourde : prenez un vase haut et stable." },
  { id: "mimosa", nom: "Mimosa", latin: "Acacia dealbata", saison: "hiver", periode: "janvier à mars", mois: [1, 2, 3], prix: "11 € la branche", photo: "mimosa.webp", credit: "Reika Makes / Unsplash", texte: "Du soleil en petites boules, au moment où on en a le plus besoin.", conseil: "Il craint l'air sec : éloignez-le du radiateur." },
  { id: "anemone", nom: "Anémone", latin: "Anemone coronaria", saison: "hiver", periode: "janvier à avril", mois: [1, 2, 3, 4], prix: "13 € la botte de 10", photo: "anemone.webp", credit: "Sef B / Unsplash", texte: "Un cœur noir, des pétales francs. Elle se ferme le soir et se rouvre le matin.", conseil: "Coupez les tiges en biais et changez l'eau souvent." },
  { id: "perce-neige", nom: "Perce-neige", latin: "Galanthus nivalis", saison: "hiver", periode: "janvier à mars", mois: [1, 2, 3], prix: "6 € la petite botte", photo: "perce-neige.webp", credit: "Aliona Zahrai / Unsplash", texte: "Une clochette blanche qui perce la neige, la première fleur de l'année.", conseil: "Toxique si ingérée, bulbe compris. Elle se fane vite coupée : petit vase, eau fraîche, endroit frais." },
  { id: "camelia", nom: "Camélia", latin: "Camellia japonica", saison: "hiver", periode: "février à avril", mois: [2, 3, 4], prix: "10 € la branche", photo: "camelia.webp", credit: "MAK / Unsplash", texte: "Des pétales épais, presque de porcelaine, sur un feuillage vernissé.", conseil: "Il craint la chaleur et les secousses : gardez-le au frais, ou posez la fleur à flotter dans une coupe d'eau." },
  { id: "cyclamen", nom: "Cyclamen", latin: "Cyclamen persicum", saison: "hiver", periode: "novembre à mars", mois: [11, 12, 1, 2, 3], prix: "8 € le pot", photo: "cyclamen.webp", credit: "Alexander Burr / Unsplash", texte: "Des fleurs aux pétales relevés comme des ailes, au-dessus d'un feuillage marbré.", conseil: "Toxique si ingéré, tubercule surtout. Arrosez par en dessous sans mouiller le cœur, et gardez-le au frais." },
  { id: "hamamelis", nom: "Hamamélis", latin: "Hamamelis mollis", saison: "hiver", periode: "décembre à février", mois: [12, 1, 2], prix: "12 € la branche", photo: "hamamelis.webp", credit: "Zoshua Colah / Unsplash", texte: "Des fils de soie jaunes sur une branche nue, parfumés, en plein gel.", conseil: "Coupez les branches en biais et mettez-les dans de l'eau tiède : elles s'ouvrent à la chaleur de la pièce." }
];
