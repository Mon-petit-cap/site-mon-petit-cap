/* =====================================================================
   MON PETIT CAP : LE SEUL FICHIER À MODIFIER
   Destinations, photos, budgets, étapes, activités et contacts.
   Gardez les guillemets et les virgules. Guide : README-GITHUB.txt
   ===================================================================== */
const SITE = {
  contact: {
    telephone: "06 16 93 13 06",
    email: "liotaudkylian1203@gmail.com", // adresse qui reçoit les demandes
    whatsapp: "33616931306", // chiffres seulement, avec 33 : "33612345678"
    instagram: "https://www.instagram.com/ltd.kylian/", // ex. "https://www.instagram.com/monpetitcap"
    formulaire: ""    // facultatif : adresse d'un service de formulaire (voir README)
  },

  /* Photos : Wikimedia Commons (licences libres, crédit obligatoire).
     "fichier" = nom exact de la page Commons, ou le chemin d'une image ajoutée
   au dépôt, ex. "images/cracovie/wawel.jpg" (voir PHOTOS.md). */
  photos: {
    accueil:    { fichier: "View of La Pelosa, Stintino (Sardinia, Italy) (23755969339).jpg", alt: "La plage de La Pelosa à Stintino", auteur: "Tommie Hansen", licence: "CC BY 2.0" },
    cagliari:   { fichier: "Barrio Castello - Cagliari - panoramio.jpg", alt: "Le quartier du Castello à Cagliari", auteur: "Ramon Espiña Fernandez", licence: "CC BY-SA 3.0" },
    villasimius:{ fichier: "Villasimius - Torre di Porto Giunco (1).jpg", alt: "La tour de Porto Giunco à Villasimius", auteur: "robad0b", licence: "CC BY-SA 2.0" },
    pelosa:     { fichier: "Stintino la pelosa.jpg", alt: "La Pelosa, Stintino", auteur: "Dirk Hartung", licence: "CC BY-SA 2.0" },
    parlement:  { fichier: "Budapest Parliament Building on the Danube.JPG", alt: "Le Parlement de Budapest au bord du Danube", auteur: "Styli Camateros", licence: "CC BY-SA 4.0" },
    danube:     { fichier: "Parliament Building and Cruise Boat along Danube River at Sunset - From Buda Side - Budapest - Hungary.jpg", alt: "Le Parlement et le Danube au coucher du soleil", auteur: "Adam Jones", licence: "CC BY-SA 3.0" },
    prague:     { fichier: "Night view of the Castle and Charles Bridge, Prague - 8034.jpg", alt: "Le château de Prague et le pont Charles de nuit", auteur: "Jorge Royan", licence: "CC BY-SA 3.0" },
    pont:       { fichier: "Prague September 2016-5.jpg", alt: "Le château vu depuis le pont Charles", auteur: "Alvesgaspar", licence: "CC BY-SA 4.0" },
    chia:       { fichier: "Spiaggia Su Giudeu 1.jpg", alt: "La plage de Su Giudeu à Chia", auteur: "Vid Pogacnik", licence: "CC BY-SA 4.0" },
    nora:       { fichier: "Archaeological site Nora - Pula - Sardinia - Italy - 29.jpg", alt: "Le théâtre antique de Nora", auteur: "Norbert Nagel", licence: "CC BY-SA 3.0" },
    wawel:      { fichier: "20200826 Wawel i Wisła w Krakowie 1752 1334.jpg", alt: "Le Wawel au bord de la Vistule", auteur: "Jakub Hałun", licence: "CC BY-SA 4.0" },
    rynek:      { fichier: "Sukiennice, Kraków.jpg", alt: "La Halle aux Draps à Cracovie", auteur: "Mkos", licence: "CC BY-SA 3.0 PL" },
    poetto:     { fichier: "Poetto beach.jpg", alt: "La plage du Poetto à Cagliari", auteur: "Chris", licence: "CC BY 2.0" },
    kazimierz:  { fichier: "Szeroka street, view from S, Kazimierz, Kraków, Poland.jpg", alt: "La rue Szeroka à Kazimierz", auteur: "Zygmunt Put", licence: "CC BY-SA 4.0" },
    mahon:      { fichier: "Port Mahon Minorca from Ses Piques II - panoramio.jpg", alt: "Le port de Mahón", auteur: "Santiago Lap", licence: "CC BY-SA 3.0" },
    macarella:  { fichier: "Cala Macarella (Menorca).jpg", alt: "La crique de Macarella à Minorque", auteur: "Bolinhodeamor", licence: "CC BY-SA 4.0" },
    ciutadella: { fichier: "Passeig des Moll, 13-15, 07760 Ciutadella de Menorca, Illes Balears, Spain - panoramio.jpg", alt: "Le port de Ciutadella", auteur: "Anka D.", licence: "CC BY 3.0" }
  },

  /* Catalogue : ajoutez un pays ou une région ici. */
  pays: [
    { nom: "Italie", regions: [
      { id: "sardaigne", nom: "Sardaigne", photo: "pelosa", texte: "Criques claires, villages perchés et tours de pierre." },
      { id: "dolomites", nom: "Dolomites" }, { id: "rome", nom: "Rome" }, { id: "sicile", nom: "Sicile" } ] },
    { nom: "Hongrie", regions: [ { id: "budapest", nom: "Budapest", texte: "La capitale hongroise, entre Danube et bains thermaux." } ] },
    { nom: "Tchéquie", regions: [ { id: "prague", nom: "Prague", texte: "La ville aux cent clochers." } ] },
    { nom: "Pologne", regions: [ { id: "cracovie", nom: "Cracovie", texte: "Ancienne capitale royale, à découvrir à pied." } ] },
    { nom: "Espagne", regions: [ { id: "minorque", nom: "Minorque", texte: "La Baléare paisible, entre criques et préhistoire." } ] },
    { nom: "Islande", regions: [ { id: "cote-sud", nom: "Côte Sud" }, { id: "circuit-complet", nom: "Circuit complet" } ] }
  ],

  /* OFFRES FLASH : dates imposées, prix avantageux.
     Pour publier une vraie offre, copiez un bloc, retirez "exemple: true" et remplissez :
     prix (par personne, ex. 189), observe: "5 janvier 2027", expire: "2027-01-08" (année-mois-jour).
     Une offre expirée disparaît toute seule. Les exemples disparaissent dès qu'une vraie offre existe.
     N'écrivez que des prix réellement constatés. */
  offres: [
    { exemple: true, titre: "Escapade à Budapest", photo: "danube", depart: "Paris", dates: "4 jours, à dates imposées", inclus: "Vols repérés et idée d'hébergement", prix: null, observe: "", expire: "" },
    { exemple: true, titre: "Escapade à Prague", photo: "pont", depart: "Paris", dates: "4 jours, à dates imposées", inclus: "Vols repérés et idée d'hébergement", prix: null, observe: "", expire: "" }
  ],

  /* Circuits : "region" doit reprendre l'id d'une région ci-dessus.
     Budget : [poste, montant TOTAL pour le groupe]. Les totaux se calculent seuls. */
  circuits: [
  /* ===== CIRCUITS GRATUITS AVEC CHOIX DE LA VILLE DE DÉPART =====
     Vol : dans "departs", aller-retour PAR PERSONNE (seul prix qui change selon la ville).
     heberg = [mini, maxi] LOGEMENT ENTIER (un départ à d'autres dates peut avoir le sien), voiture = total. */
  { id: "sardaigne-ete", region: "sardaigne", gratuit: true, carte: "sardaigne", photo: "chia",
    nom: "La Sardaigne, le paradis méditerranéen à petit prix",
    destination: "Cagliari et le sud de la Sardaigne", arrivee: "Cagliari (aéroport d'Elmas)",
    dates: "10 au 17 juillet 2027", duree: "8 jours, 7 nuits", type: "Plages, patrimoine et villages",
    resume: "Plages turquoise, patrimoine antique, villages méditerranéens et cuisine italienne.",
    releve: "31 décembre 2026",
    heberg: [600, 800], voiture: 166, repas: 40, // logement entier et voiture : total du séjour ; repas : repère par personne et par jour
    departs: [
      { ville: "Marseille", compagnie: "Volotea", vol: 67, dates: "10 au 17 juillet 2027", nuits: 7, note: "Bagages, assurance et options non inclus." },
      { ville: "Paris", compagnie: "EasyJet", vol: 154, dates: "10 au 17 juillet 2027", nuits: 7, note: "Option à vérifier pour ces dates." },
      { ville: "Lyon", compagnie: "EasyJet", vol: 145, dates: "10 au 17 juillet 2027", nuits: 7, note: "Option à vérifier pour ces dates." } ],
    voitureInfo: "Toyota Aygo (4 places) via Auto Europe, prise au terminal. Recommandée pour les plages et sites éloignés, mais pas obligatoire. Carburant et stationnement en plus.",
    avec: {
      points: [["Cagliari",39.22,9.11],["Nora",38.98,9.02],["Chia",38.89,8.87],["Villasimius",39.14,9.52]],
      programme: [
        { titre: "Arrivée à Cagliari", trajet: "Aéroport → centre", texte: "Voiture, installation, puis Marina, Castello, Bastion Saint-Rémy et Piazza Yenne. Dîner sarde dans une trattoria.", photo: "cagliari", culture: ["Une ville portuaire ancienne", "Plusieurs civilisations méditerranéennes ont façonné Cagliari. Le quartier Castello la domine depuis ses hauteurs."] },
        { titre: "Cagliari et le Poetto", trajet: "Centre et bord de mer", texte: "Matin : cathédrale Santa Maria et ruelles du Castello. Après-midi : plage du Poetto et parc de Molentargius, connu pour ses flamants roses. Soir : apéritif dans la Marina." },
        { titre: "Nora, la cité antique", trajet: "Environ 35 km, 45 min", texte: "Vestiges de la cité, mosaïques selon les espaces accessibles, puis plage de Nora avant le retour.", photo: "nora", culture: ["Nora", "D'origine phénicienne et punique, la cité a connu une importante période romaine. Elle témoigne de l'ancienneté des échanges en Sardaigne."] },
        { titre: "Chia et les plages du sud", trajet: "Environ 50 km, 1 h", texte: "Route panoramique, plage de Su Giudeu, dunes et maquis. Cala Cipolla selon l'accès. Une journée pour profiter, sans courir.", photo: "chia" },
        { titre: "Villasimius et Capo Carbonara", trajet: "Environ 50 km, 1 h 10", texte: "Village, plage de Porto Giunco, panorama et baignade autour du cap.", photo: "villasimius", culture: ["Un milieu protégé", "Les eaux autour du cap forment une aire marine protégée : respectez les herbiers, les zones réglementées et ne ramassez rien."] },
        { titre: "La Sardaigne authentique", trajet: "Arrière-pays au choix", texte: "Un village, un marché selon le jour, les paysages du maquis. En option : dégustation de produits locaux (tarif à demander)." },
        { titre: "Entre mer et vieille ville", trajet: "Cagliari", texte: "Dernière baignade, temps libre, souvenirs et dîner de fin de séjour." },
        { titre: "Retour", trajet: "Rendre la voiture à l'aéroport", texte: "Vol retour. Ajustez cette journée aux horaires réels du vol." } ] },
    sans: {
      intro: "Cagliari comme unique base : on alterne ville, nature et plage, sans changer de logement.",
      transport: "À pied, bus urbains, bus régionaux ARST ou train. Certaines plages du sud (Chia notamment) sont difficiles d'accès sans voiture : préférez une excursion ou une plage accessible.",
      points: [["Cagliari",39.22,9.11],["Poetto",39.20,9.16],["Pula / Nora",38.98,9.02],["Villasimius",39.14,9.52]],
      programme: [
        { titre: "Arrivée à Cagliari", trajet: "Train aéroport → gare centrale", texte: "Installation près de la Marina ou de la gare, promenade et dîner.", photo: "cagliari" },
        { titre: "Castello et Marina", trajet: "À pied", texte: "Cathédrale Santa Maria, Bastion Saint-Rémy, ruelles et apéritif dans la Marina.", culture: ["Le Castello", "Le quartier historique domine la ville et le golfe depuis ses hauteurs."] },
        { titre: "Poetto et Molentargius", trajet: "Bus urbain", texte: "Flamants roses au parc de Molentargius le matin, baignade au Poetto ensuite.", photo: "poetto" },
        { titre: "Pula et Nora", trajet: "Bus ARST vers Pula, environ 50 min", texte: "Puis environ 3 km jusqu'au site (navette, taxi ou marche, à vérifier). Une excursion organisée évite les correspondances.", photo: "nora", culture: ["Nora", "Phéniciens, Puniques puis Romains se sont succédé sur cette presqu'île."] },
        { titre: "Une grande journée plage", trajet: "Bus ARST vers Villasimius, ou excursion", texte: "Une seule plage, sans enchaîner. Porto Giunco est à quelques kilomètres du village : vérifiez la navette ou prévoyez un taxi, ainsi que les horaires de retour.", photo: "villasimius" },
        { titre: "Marchés et saveurs", trajet: "À pied", texte: "Marché provisoire de San Benedetto, piazza Nazzari (le bâtiment historique est en travaux ; horaires à vérifier), spécialités sardes, après-midi libre." },
        { titre: "Dernière douceur", trajet: "Bus urbain", texte: "Matinée au Poetto ou à Calamosca, souvenirs et dîner d'au revoir." },
        { titre: "Retour", trajet: "Train vers l'aéroport", texte: "Vol retour. Ajustez cette journée aux horaires réels du vol." } ] },
    conseils: [
      ["Réservation", "Juillet est en haute saison : réservez vite vol, logement et voiture, et lisez les conditions d'annulation."],
      ["À réserver en avance", "Excursions, et accès aux plages à quota s'il y en a à vos dates."],
      ["Forte chaleur ou mauvais temps", "Musée archéologique national de Cagliari, marché provisoire de San Benedetto, visites en début et fin de journée."] ] },

  { id: "cracovie", region: "cracovie", gratuit: true, photo: "wawel",
    nom: "Cracovie, l'Europe secrète à prix doux",
    destination: "Cracovie, Pologne", arrivee: "Cracovie (aéroport de Balice)",
    dates: "6 au 9 mars 2027", duree: "4 jours, 3 nuits", type: "City-trip culturel",
    resume: "Architecture médiévale, histoire polonaise, quartiers authentiques et gastronomie.",
    releve: "31 décembre 2026",
    heberg: [150, 200], voiture: 10, repas: 25, // logement entier et voiture : total du séjour ; repas : repère par personne et par jour
    departs: [
      { ville: "Lyon", compagnie: "Wizz Air", vol: 48, dates: "6 au 9 mars 2027", nuits: 3 },
      { ville: "Paris", compagnie: "Ryanair", vol: 71, dates: "6 au 9 mars 2027", nuits: 3 },
      { ville: "Marseille", compagnie: "Ryanair", vol: 135, dates: "5 au 7 mars 2027", nuits: 2, duree: "3 jours, 2 nuits", heberg: [100,150], // autres dates, donc autre prix de logement
       
        note: "Programme adapté à ce vol : 3 jours, 2 nuits.",
        programmes: {
          avec: [
            { titre: "Arrivée et grande place", trajet: "Selon l'heure d'arrivée (à confirmer)", texte: "Installation, puis Rynek Główny, Halle aux Draps et parc Planty selon le temps disponible. Dîner polonais.", photo: "rynek" },
            { titre: "Le Wawel et Kazimierz", trajet: "Journée complète, à pied", texte: "Matin : cour du château et cathédrale (billets et horaires à vérifier), bords de la Vistule et statue du dragon. Après-midi : Kazimierz, rue Szeroka, pont Bernatek et place des Héros du Ghetto.", photo: "kazimierz", culture: ["La légende du dragon", "Un dragon aurait vécu au pied du Wawel. La grotte qui porte son nom n'est pas accessible en mars."] },
            { titre: "Dernière balade", trajet: "Selon l'heure du vol (à confirmer)", texte: "Courte promenade près du logement, spécialités locales, puis aéroport." } ],
          sans: [
            { titre: "Arrivée et grande place", trajet: "Train depuis l'aéroport, heure à confirmer", texte: "Installation, puis Rynek Główny, Halle aux Draps et parc Planty selon le temps disponible.", photo: "rynek" },
            { titre: "Le Wawel et Kazimierz", trajet: "À pied et en tramway", texte: "Cour du château et cathédrale le matin, puis Kazimierz et Podgórze l'après-midi.", photo: "kazimierz" },
            { titre: "Au revoir", trajet: "Train vers l'aéroport, selon l'heure du vol", texte: "Courte promenade et spécialités locales avant le vol." } ] } } ],
    voitureInfo: "La voiture n'est pas indispensable à Cracovie : le centre se visite à pied et en tramway. Tarif indicatif : 10 € pour le séjour (Rentcarla), à vérifier au moment de la réservation.",
    avec: {
      intro: "La voiture reste au parking pour la ville : elle ne sert que pour une sortie facultative hors de Cracovie.",
      programme: [
        { titre: "Immersion dans la vieille ville", trajet: "À pied, selon l'heure d'arrivée (à confirmer)", texte: "Rynek Główny, Halle aux Draps, basilique Sainte-Marie, rue Floriańska, porte Saint-Florian et parc Planty. Dîner polonais.", photo: "rynek", culture: ["L'ancienne capitale", "Cracovie conserve un centre médiéval et Renaissance remarquable, inscrit au patrimoine mondial de l'UNESCO."] },
        { titre: "Wawel et légendes", trajet: "Route royale, à pied", texte: "Cour du château, cathédrale selon horaires et billets, bords de la Vistule et statue du dragon. ", photo: "wawel", culture: ["Le Wawel", "Siège du pouvoir royal polonais pendant des siècles. Selon la légende, un dragon vivait au pied de la colline ; la grotte qui porte son nom n'est pas accessible en mars."] },
        { titre: "Kazimierz et Podgórze", trajet: "À pied, par le pont Bernatek", texte: "Rue Szeroka, synagogues et lieux de mémoire, place des Héros du Ghetto, usine de Schindler (musée sur réservation). Dîner à Kazimierz.", culture: ["Deux quartiers, une mémoire", "Kazimierz fut une ville distincte avant d'être intégrée. Podgórze est lié à l'histoire du ghetto pendant la Seconde Guerre mondiale."] },
        { titre: "Dernières découvertes", trajet: "Selon l'heure du vol", texte: "Petit-déjeuner polonais, souvenirs, obwarzanek, puis retour à l'aéroport. Variante : raccourcissez si le vol est matinal." } ] },
    sans: {
      intro: "La meilleure façon de voir Cracovie : tout le programme principal se fait à pied et en tramway.",
      transport: "Aéroport ↔ gare centrale en train, ou taxi selon les horaires. En ville : marche et tramway.",
      programme: [
        { titre: "La grande place", trajet: "Train depuis l'aéroport", texte: "Installation, puis Rynek Główny, Halle aux Draps et parc Planty.", photo: "rynek", culture: ["UNESCO", "Le centre historique de Cracovie est inscrit au patrimoine mondial."] },
        { titre: "Le Wawel", trajet: "À pied", texte: "Cour du château, cathédrale, balade le long de la Vistule et café historique.", photo: "wawel" },
        { titre: "Kazimierz et Podgórze", trajet: "Tramway et marche", texte: "Quartier juif, pont Bernatek, place des Héros du Ghetto et soirée à Kazimierz.", photo: "kazimierz" },
        { titre: "Au revoir", trajet: "Train vers l'aéroport", texte: "Dernière promenade et spécialités locales avant le vol." } ] },
    conseils: [
      ["Réservation", "Réservez le musée de l'usine de Schindler et les billets du Wawel à l'avance. Horaires à vérifier."],
      ["Météo de mars", "Il peut faire froid : superposez les couches. Repli : Halle aux Draps, musées, cafés."],
      ["Argent", "La monnaie est le złoty, pas l'euro."],
      ["Prolonger son séjour", "Mine de sel de Wieliczka (train depuis Cracovie) ou Auschwitz-Birkenau (bus ou excursion, réservation obligatoire) : chacun demande une demi-journée à une journée en plus."] ] },

  { id: "minorque", region: "minorque", gratuit: true, photo: "macarella",
    nom: "Minorque, l'île secrète des Baléares",
    destination: "Minorque, Espagne", arrivee: "Mahón (aéroport de Minorque)",
    dates: "21 au 23 juin 2027", duree: "3 jours, 2 nuits", type: "Criques et villages historiques",
    resume: "Criques, villages historiques et culture insulaire en une courte escapade.",
    releve: "31 décembre 2026",
    heberg: [300, 400], voiture: 70, repas: 40, // logement entier et voiture : total du séjour ; repas : repère par personne et par jour
    departs: [
      { ville: "Paris", compagnie: "Vueling", vol: 62, dates: "21 au 23 juin 2027", nuits: 2 },
      { ville: "Marseille", compagnie: "Ryanair ou Volotea", vol: 71, dates: "21 au 23 juin 2027", nuits: 2 } ],
    voitureInfo: "70 € pour le séjour via Trip.com. Recommandée pour voir plusieurs criques : anticipez distances, stationnement et accès aux plages en été.",
    avec: {
      programme: [
        { titre: "Ciutadella et première crique", trajet: "Mahón → Ciutadella, environ 1 h, selon l'heure d'arrivée (à confirmer)", texte: "Place Es Born, cathédrale, ruelles et port. Baignade à Cala Macarella ou Cala Turqueta selon les accès, réglementés en été. Dîner à Ciutadella.", photo: "ciutadella", culture: ["L'ancienne capitale", "Palais, églises et vieilles rues de Ciutadella témoignent de son passé de capitale de Minorque."] },
        { titre: "Préhistoire et Mahón", trajet: "Traversée de l'île", texte: "Naveta des Tudons ou Torre d'en Galmés (horaires à vérifier), puis Mahón, son port et, selon la météo, Cala Mesquida. Dîner à Cales Fonts.", culture: ["La Minorque talayotique", "Talayots, taulas et navetas : ce patrimoine préhistorique est inscrit à l'UNESCO."] },
        { titre: "Dernière balade", trajet: "Selon l'heure du vol", texte: "Petit-déjeuner, produits locaux, dernière baignade si possible, voiture rendue et retour." } ] },
    sans: {
      intro: "Une seule base, Mahón : proche de l'aéroport et de la gare routière.",
      transport: "Bus aéroport → Mahón, puis bus de l'île (horaires d'été à vérifier). Toutes les plages et criques ne sont pas accessibles sans voiture. Horaires de bus, accès aux plages et excursions varient selon la saison.",
      programme: [
        { titre: "Mahón et son port", trajet: "Bus L10 depuis l'aéroport", texte: "Installation, vieille ville, panorama sur le port et dîner à Cales Fonts.", photo: "mahon", culture: ["Un grand port naturel", "Celui de Mahón a attiré plusieurs puissances, dont les Britanniques au XVIIIe siècle."] },
        { titre: "Une journée à Ciutadella", trajet: "Bus L1, environ 1 h", texte: "Place Es Born, cathédrale et port. Option plage : un bus d'été vers une crique, si la ligne et l'horaire conviennent. Retour à Mahón.", photo: "ciutadella" },
        { titre: "Matinée tranquille", trajet: "À pied, puis bus", texte: "Marché et produits locaux à Mahón, puis retour à l'aéroport. En option : excursion organisée si le vol est tardif." } ] },
    conseils: [
      ["Réservation", "Réservez le logement tôt, près de la gare routière si vous n'avez pas de voiture."],
      ["Plages", "Certaines criques limitent l'accès en été : renseignez-vous la veille."],
      ["Vent ou pluie", "Vieilles villes, musée de Minorque à Mahón, marchés."] ] },

  /* ===== AUTRES CIRCUITS ===== */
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
