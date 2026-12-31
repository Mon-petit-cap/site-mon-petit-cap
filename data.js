/* =====================================================================
   MON PETIT CAP : LE SEUL FICHIER À MODIFIER
   Destinations, photos, budgets, étapes, activités et contacts.
   Gardez les guillemets et les virgules. Guide : README.md
   ===================================================================== */
const SITE = {
  contact: {
    telephone: "06 16 93 13 06",
    email: "liotaudkylian1203@gmail.com",        // ex. "bonjour@exemple.fr"
    whatsapp: "33616931306", // chiffres seulement, avec 33 : "33612345678"
    instagram: "https://www.instagram.com/ltd.kylian/", // ex. "https://www.instagram.com/monpetitcap"
    formulaire: ""    // facultatif : adresse d'un service de formulaire (voir README)
  },

  /* Photos : Wikimedia Commons (licences libres, crédit obligatoire).
     "fichier" = nom exact de la page Commons, ou un chemin "assets/images/x.jpg". */
  photos: {
    accueil:    { fichier: "View of La Pelosa, Stintino (Sardinia, Italy) (23755969339).jpg", alt: "La plage de La Pelosa à Stintino", auteur: "Tommie Hansen", licence: "CC BY 2.0" },
    cagliari:   { fichier: "Barrio Castello - Cagliari - panoramio.jpg", alt: "Le quartier du Castello à Cagliari", auteur: "Ramon Espiña Fernandez", licence: "CC BY-SA 3.0" },
    villasimius:{ fichier: "Villasimius - Torre di Porto Giunco (1).jpg", alt: "La tour de Porto Giunco à Villasimius", auteur: "robad0b", licence: "CC BY-SA 2.0" },
    barumini:   { fichier: "Nuraghe Su Nuraxi - Barumini - Sardinia - Italy - 04.jpg", alt: "Le nuraghe Su Nuraxi à Barumini", auteur: "Norbert Nagel", licence: "CC BY-SA 3.0" },
    pelosa:     { fichier: "Stintino la pelosa.jpg", alt: "La Pelosa, Stintino", auteur: "Dirk Hartung", licence: "CC BY-SA 2.0" },
    alghero:    { fichier: "Alghero bastioni c o.jpg", alt: "Les remparts d'Alghero", auteur: "jimmyroq", licence: "CC BY-SA 2.0" },
    castelsardo:{ fichier: "Castelsardo, panorama (01).jpg", alt: "Le village de Castelsardo", auteur: "Gianni Careddu", licence: "CC BY-SA 4.0" },
    bosa:       { fichier: "Bosa lungo Temo.jpg", alt: "Bosa au bord du fleuve Temo", auteur: "Margherita1986", licence: "CC BY-SA 3.0" },
    parlement:  { fichier: "Budapest Parliament Building on the Danube.JPG", alt: "Le Parlement de Budapest au bord du Danube", auteur: "Styli Camateros", licence: "CC BY-SA 4.0" },
    danube:     { fichier: "Parliament Building and Cruise Boat along Danube River at Sunset - From Buda Side - Budapest - Hungary.jpg", alt: "Le Parlement et le Danube au coucher du soleil", auteur: "Adam Jones", licence: "CC BY-SA 3.0" },
    prague:     { fichier: "Night view of the Castle and Charles Bridge, Prague - 8034.jpg", alt: "Le château de Prague et le pont Charles de nuit", auteur: "Jorge Royan", licence: "CC BY-SA 3.0" },
    pont:       { fichier: "Prague September 2016-5.jpg", alt: "Le château vu depuis le pont Charles", auteur: "Alvesgaspar", licence: "CC BY-SA 4.0" }
  },

  /* Catalogue : ajoutez un pays ou une région ici. */
  pays: [
    { nom: "Italie", regions: [
      { id: "sardaigne", nom: "Sardaigne", photo: "pelosa", texte: "Criques claires, villages perchés et tours de pierre." },
      { id: "dolomites", nom: "Dolomites" }, { id: "rome", nom: "Rome" }, { id: "sicile", nom: "Sicile" } ] },
    { nom: "Hongrie", regions: [ { id: "budapest", nom: "Budapest", texte: "La capitale hongroise, entre Danube et bains thermaux." } ] },
    { nom: "Tchéquie", regions: [ { id: "prague", nom: "Prague", texte: "La ville aux cent clochers." } ] },
    { nom: "Islande", regions: [ { id: "cote-sud", nom: "Côte Sud" }, { id: "circuit-complet", nom: "Circuit complet" } ] }
  ],

  /* OFFRES FLASH : dates imposées, prix avantageux.
     Pour publier une vraie offre, copiez un bloc, retirez "exemple: true" et remplissez :
     prix (par personne, ex. 189), observe: "5 janvier 2027", expire: "2027-01-08" (année-mois-jour).
     Une offre expirée disparaît toute seule. Les exemples disparaissent dès qu'une vraie offre existe.
     N'écrivez que des prix réellement constatés. */
  offres: [
    { titre: "Escapade à Budapest", photo: "danube", depart: "Paris", dates: "4 jours, à dates imposées", inclus: "Vols repérés et idée d'hébergement", prix: 1000, observe: "26-12-2026", expire: "2027-01-08" },
    { exemple: true, titre: "Escapade à Prague", photo: "pont", depart: "Paris", dates: "4 jours, à dates imposées", inclus: "Vols repérés et idée d'hébergement", prix: null, observe: "", expire: "" }
  ],

  /* Circuits : "region" doit reprendre l'id d'une région ci-dessus.
     Budget : [poste, montant TOTAL pour le groupe]. Les totaux se calculent seuls. */
  circuits: [
  { id: "sardaigne-sud", region: "sardaigne", nom: "Sardaigne", carte: "sardaigne", photo: "villasimius",
    jours: 7, nuits: 6, type: "Mer et culture, rythme doux", voyageurs: 2, verifie: "30 décembre 2026",
    periode: "juin ou septembre 2027, départ de Paris",
    resume: "Cagliari comme base, les plages du sud et un grand site préhistorique.",
    budget: [["Vols aller-retour",340],["Hébergement (6 nuits)",660],["Location de voiture",315],["Carburant et stationnement",110],["Activités et excursions",90],["Restaurants et alimentation",490],["Imprévus",200]],
    variante: { nom: "Sans voiture", texte: "Restez à Cagliari, rejoignez Villasimius et Pula en bus ARST (Cagliari–Villasimius : environ 1 h 15, 3 à 6 €) et remplacez Barumini par une excursion organisée (dès 70 € par personne).",
      budget: [["Vols aller-retour",340],["Hébergement (6 nuits)",660],["Bus et transferts",80],["Activités et excursions",200],["Restaurants et alimentation",490],["Imprévus",200]] },
    points: [["Cagliari",39.22,9.11],["Villasimius",39.14,9.52],["Barumini",39.71,9.00],["Pula / Nora",38.99,9.00],["Chia",38.90,8.88]],
    programme: [
      { titre: "Arrivée à Cagliari", trajet: "Aéroport → centre : train, quelques minutes", texte: "Installation, puis balade dans la Marina et dîner.", photo: "cagliari",
        culture: ["Le Bastion Saint Remy", "Construit entre 1899 et 1902 sur les anciens remparts, il porte le nom du premier vice-roi piémontais de l'île."] },
      { titre: "Le Castello et le Poetto", trajet: "À pied et en bus urbain", texte: "Matin dans la vieille ville haute, après-midi sur la plage du Poetto.",
        culture: ["Une ville sur les collines", "Comme Rome, Cagliari est dite bâtie sur sept collines. Phéniciens, Pisans, Aragonais et Savoie y ont laissé leur marque."] },
      { titre: "Villasimius", trajet: "Environ 50 km, 1 h 10", texte: "Plage de Porto Giunco et montée à la tour. Partir tôt en été.", photo: "villasimius" },
      { titre: "Barumini", trajet: "Environ 65 km, 1 h", texte: "Visite guidée de Su Nuraxi et de la Casa Zapata (billet unique, 15 €).", photo: "barumini",
        culture: ["Les nuraghes", "Ces tours de pierre de l'âge du Bronze n'existent qu'en Sardaigne. Su Nuraxi est inscrit à l'UNESCO depuis 1997."] },
      { titre: "Nora et Pula", trajet: "Environ 35 km, 45 min", texte: "Site antique de Nora en bord de mer, puis fin de journée à Pula.",
        culture: ["À table", "Goûtez les malloreddus (petites pâtes), le pane carasau, et les seadas au miel en dessert."] },
      { titre: "Chia", trajet: "Environ 50 km de Cagliari, 1 h", texte: "Dunes, lagunes et baignade. Journée sans programme chargé." },
      { titre: "Retour", trajet: "Rendre la voiture à l'aéroport", texte: "Marché de San Benedetto s'il reste du temps (vérifier l'ouverture), puis vol." } ],
    hebergements: ["Cagliari, quartiers Marina ou Villanova : B&B ou appartement pour les 6 nuits, sans changer de valise."] },

  { id: "budapest", region: "budapest", nom: "Week-end à Budapest", photo: "parlement",
    jours: 4, nuits: 3, type: "Ville, histoire et bains thermaux", voyageurs: 2, verifie: "31 décembre 2026",
    periode: "juin ou septembre 2027, départ de Paris",
    resume: "Buda, Pest, le Danube et une après-midi aux thermes.",
    budget: [["Vols aller-retour",260],["Hébergement (3 nuits)",285],["Transports sur place",40],["Activités et entrées",140],["Restaurants et alimentation",280],["Imprévus",90]],
    points: [["Parlement",47.507,19.046],["Château de Buda",47.496,19.040],["Bastion des Pêcheurs",47.502,19.035],["Thermes Széchenyi",47.519,19.082],["Grandes Halles",47.487,19.058]],
    programme: [
      { titre: "Arrivée et bords du Danube", trajet: "Aéroport → centre en transports en commun", texte: "Installation, puis promenade le soir le long du fleuve.",
        culture: ["Trois villes en une", "Budapest naît en 1873 de la réunion de Buda, Óbuda et Pest."] },
      { titre: "Buda, côté colline", trajet: "À pied, par le pont des Chaînes", texte: "Quartier du château et Bastion des Pêcheurs.",
        culture: ["Le pont des Chaînes", "Ouvert en 1849, il est le premier pont permanent entre Buda et Pest."] },
      { titre: "Parlement et thermes", trajet: "Métro", texte: "Visite guidée du Parlement (7 000 Ft, environ 19 €, pour les citoyens européens), puis bains Széchenyi (13 200 Ft, environ 36 €, en semaine).", photo: "danube",
        culture: ["Un Parlement sur le Danube", "Ce grand édifice néogothique a été construit entre 1885 et 1904."] },
      { titre: "Grandes Halles et retour", trajet: "Tram le long du Danube", texte: "Marché couvert (fermé le dimanche), puis aéroport.",
        culture: ["À table", "Goûtez le goulash, une soupe au paprika, et le lángos, une galette frite."] } ],
    hebergements: ["Pest, quartiers centraux (districts V, VI ou VII) : hôtel 3 étoiles ou appartement."] },

  { id: "prague", region: "prague", nom: "Week-end à Prague", photo: "prague",
    jours: 4, nuits: 3, type: "Ville et vieilles pierres", voyageurs: 2, verifie: "31 décembre 2026",
    periode: "juin ou septembre 2027, départ de Paris",
    resume: "Vieille Ville, pont Charles et château, presque tout à pied.",
    budget: [["Vols aller-retour",260],["Hébergement (3 nuits)",330],["Transports sur place",40],["Activités et entrées",90],["Restaurants et alimentation",240],["Imprévus",90]],
    points: [["Place de la Vieille Ville",50.087,14.421],["Pont Charles",50.086,14.411],["Château de Prague",50.090,14.401],["Petřín",50.083,14.395],["Vyšehrad",50.065,14.420]],
    programme: [
      { titre: "Arrivée et Vieille Ville", trajet: "Aéroport → centre en bus et métro", texte: "Place de la Vieille Ville et horloge astronomique.",
        culture: ["L'horloge astronomique", "Installée en 1410 sur l'hôtel de ville, elle s'anime à chaque heure en journée."] },
      { titre: "Pont Charles et Malá Strana", trajet: "À pied", texte: "Traversée tôt le matin, puis ruelles et colline de Petřín.", photo: "pont",
        culture: ["Le pont Charles", "Commencé en 1357 sous Charles IV, il est bordé d'une trentaine de statues baroques."] },
      { titre: "Le Château", trajet: "Tram", texte: "Cathédrale Saint-Guy, ancien palais royal et ruelle d'Or (circuit principal : 450 couronnes, environ 18 €).",
        culture: ["Plus de mille ans", "Le château remonte à la fin du IXe siècle et reste le siège du président tchèque."] },
      { titre: "Vyšehrad et retour", trajet: "Métro", texte: "Promenade sur les remparts, puis aéroport.",
        culture: ["À table", "La svíčková, bœuf en sauce crémeuse aux légumes, est un classique."] } ],
    hebergements: ["Vinohrady ou Staré Město : hôtel 3 étoiles ou appartement proche du métro."] }
  ]
};
if (typeof module !== "undefined") module.exports = SITE;
