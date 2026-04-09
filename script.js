/* ================================================================
   FICHIER : script.js
   RÔLE    : Toute la logique dynamique :
             - Affichage des plats avec photos
             - Filtres par catégorie
             - Modale de détail + sélection de quantité
             - Panier (ajout, suppression, total)
             - Confirmation de commande

   PLAN DU FICHIER :
   1. Données des plats (photos incluses)
   2. Données des catégories
   3. Variables globales (panier, plat sélectionné)
   4. Création des boutons filtres
   5. Affichage des cartes de plats
   6. Modale de détail
   7. Gestion du panier
   8. Confirmation de commande
   9. Lancement
================================================================ */


/* ================================================================
   1. DONNÉES DES PLATS
   Chaque plat a une propriété "photo" qui pointe vers
   une image gratuite sur Unsplash (aucune installation requise).
   Format de l'URL Unsplash : ?w=400&q=80 pour une bonne qualité.
================================================================ */
const plats = [
  {
    nom:       "Thiéboudienne",
    categorie: "plat-principal",
    photo:     "images/thieb djeun.jpg",
    prix:      5000,
    affixePrix: "FCFA",
    desc:      "Le plat national sénégalais. Riz au poisson avec légumes mijotés dans une sauce tomate parfumée."
  },
  {
    nom:       "Yassa Poulet",
    categorie: "plat-principal",
    photo:     "images/yassapoulet.webp",
    prix:      6000,
    affixePrix: "FCFA",
    desc:      "Poulet mariné au citron et à l'oignon, grillé puis mijoté. Un classique de la cuisine sénégalaise."
  },
  {
    nom:       "Mafé",
    categorie: "plat-principal",
    photo:     "images/mafe.jpg",
    prix:      5000,
    affixePrix: "FCFA",
    desc:      "Ragoût de viande à la sauce d'arachide avec légumes. Servi avec du riz blanc."
  },
  {
    nom:       "Thiébou Yapp",
    categorie: "plat-principal",
    photo:     "images/thiebou-yaap.jpg",
    prix:      5000,
    affixePrix: "FCFA",
    desc:      "Riz à la viande de bœuf. Version terre du thiéboudienne, généreux et savoureux."
  },
  {
    nom:       "Beignet crevettes",
    categorie: "entree",
    photo:     "images/Beignet-de-crevette.webp",
    prix:      3000,
    affixePrix: "FCFA",
    desc:      "Beignets croustillants aux crevettes et piment doux. Servis avec sauce tartare maison."
  },
  {
    nom:       "Fataya",
    categorie: "entree",
    photo:     "images/fataya.jpg",
    prix:      2000,
    affixePrix: "FCFA",
    desc:      "Salade fraîche avec chaussons frits farcis à la viande hachée et aux épices."
  },
  {
    nom:       "Bissap",
    categorie: "boisson",
    photo:     "images/jus-bissap.jpg",
    prix:      2500,
    affixePrix: "FCFA",
    desc:      "Jus naturel de fleurs d'hibiscus. Rafraîchissant et légèrement sucré."
  },
  {
    nom:       "Gingembre frais",
    categorie: "boisson",
    photo:     "images/gingembre.jpg",
    prix:      2500,
    affixePrix: "FCFA",
    desc:      "Jus de gingembre frais pressé, légèrement sucré. Tonique et réchauffant."
  },
  {
    nom:       "Bouye",
    categorie: "boisson",
    photo:     "images/jus-bouye.jpg",
    prix:      2500,
    affixePrix: "FCFA",
    desc:      "Jus de pain de singe (baobab). Crémeux, acidulé et riche en vitamines."
  },
  {
    nom:       "Thiakry",
    categorie: "dessert",
    photo:     "images/thiakri.webp",
    prix:      1500,
    affixePrix: "FCFA",
    desc:      "Couscous de mil au lait caillé sucré, parfumé à la vanille et à la menthe."
  },
  {
    nom:       "Bananes flambées",
    categorie: "dessert",
    photo:     "images/banane.jpg",
    prix:      2500,
    affixePrix: "FCFA",
    desc:      "Bananes dorées au beurre et caramel, flambées au rhum. Servies avec crème fraîche."
  }
];


/* ================================================================
   2. CATÉGORIES (pour les boutons de filtre)
================================================================ */
const categories = [
  { id: "tous",           label: "Tout le menu"     },
  { id: "plat-principal", label: "Plats principaux" },
  { id: "entree",         label: "Entrées"           },
  { id: "boisson",        label: "Boissons"          },
  { id: "dessert",        label: "Desserts"          }
];


/* ================================================================
   3. VARIABLES GLOBALES
   Ces variables sont utilisées dans plusieurs fonctions.
   On les déclare ici pour qu'elles soient accessibles partout.
================================================================ */

/* Le panier est un tableau d'objets { plat, quantite } */
let panier = [];

/* Le plat actuellement affiché dans la modale de détail */
let platSelectionne = null;

/* La quantité choisie dans la modale */
let quantiteModale = 1;


/* ================================================================
   4. CRÉATION DES BOUTONS FILTRES
================================================================ */
const zoneFiltres = document.getElementById("filtres");

categories.forEach(function(cat) {
  const btn = document.createElement("button");
  btn.className = "btn-filtre" + (cat.id === "tous" ? " actif" : "");
  btn.textContent = cat.label;

  btn.addEventListener("click", function() {
    /* Retirer "actif" de tous les boutons */
    document.querySelectorAll(".btn-filtre").forEach(b => b.classList.remove("actif"));
    /* Ajouter "actif" au bouton cliqué */
    btn.classList.add("actif");
    /* Filtrer l'affichage */
    afficherPlats(cat.id);
  });

  zoneFiltres.appendChild(btn);
});


/* ================================================================
   5. AFFICHAGE DES CARTES DE PLATS
   Vide la grille et la remplit selon le filtre choisi.
================================================================ */
function afficherPlats(filtre) {
  const grille = document.getElementById("grille");
  grille.innerHTML = ""; /* on vide la grille */
  let nb = 0;

  plats.forEach(function(plat) {
    /* Afficher ce plat ? */
    if (filtre === "tous" || plat.categorie === filtre) {
      nb++;

      /* Création de la carte */
      const carte = document.createElement("div");
      carte.className = "carte-plat";

      /* HTML de la carte avec une vraie balise <img> pour la photo */
      carte.innerHTML =
        /* Photo : src = URL de l'image, alt = texte pour accessibilité */
        '<img class="plat-photo" src="' + plat.photo + '" alt="Photo de ' + plat.nom + '" />' +
        '<div class="plat-corps">' +
          '<div class="plat-nom">'         + plat.nom                                   + '</div>' +
          '<div class="plat-description">' + plat.desc.substring(0, 65) + '…'           + '</div>' +
          '<div class="plat-bas">' +
            '<span class="plat-prix">'                            + plat.prix.toLocaleString() + ' ' + plat.affixePrix + '</span>' +
            '<span class="badge badge-' + plat.categorie + '">'   + plat.categorie.replace("-", " ") + '</span>' +
          '</div>' +
        '</div>';

      /* Clic → ouvrir la modale de détail */
      carte.addEventListener("click", function() {
        ouvrirModaleDetail(plat);
      });

      grille.appendChild(carte);
    }
  });

  /* Mise à jour du compteur */
  document.getElementById("compteur").textContent =
    nb + " plat" + (nb > 1 ? "s" : "");
}


/* ================================================================
   6. MODALE DE DÉTAIL D'UN PLAT
   Affiche les informations complètes + boutons quantité + panier
================================================================ */

/* Ouvrir la modale avec les données d'un plat */
function ouvrirModaleDetail(plat) {
  /* On mémorise le plat sélectionné dans la variable globale */
  platSelectionne = plat;

  /* On remet la quantité à 1 à chaque ouverture */
  quantiteModale = 1;
  document.getElementById("qte-val").textContent = "1";

  /* On remplit la modale avec les données du plat */
  document.getElementById("m-photo").src = plat.photo;
  document.getElementById("m-photo").alt = "Photo de " + plat.nom;
  document.getElementById("m-nom").textContent  = plat.nom;
  document.getElementById("m-desc").textContent = plat.desc;
  document.getElementById("m-prix").textContent = plat.prix.toLocaleString() + " " + plat.affixePrix;

  /* On affiche la modale */
  document.getElementById("modale-detail").classList.add("ouvert");
}

/* Bouton "−" : diminuer la quantité (minimum 1) */
document.getElementById("btn-moins").addEventListener("click", function() {
  if (quantiteModale > 1) {
    quantiteModale--;
    document.getElementById("qte-val").textContent = quantiteModale;
  }
});

/* Bouton "+" : augmenter la quantité */
document.getElementById("btn-plus").addEventListener("click", function() {
  quantiteModale++;
  document.getElementById("qte-val").textContent = quantiteModale;
});

/* Bouton "Ajouter au panier" */
document.getElementById("btn-ajouter").addEventListener("click", function() {
  if (platSelectionne) {
    ajouterAuPanier(platSelectionne, quantiteModale);

    /* Fermer la modale après l'ajout */
    document.getElementById("modale-detail").classList.remove("ouvert");
  }
});

/* Bouton "Annuler" : ferme la modale sans rien ajouter */
document.getElementById("m-fermer").addEventListener("click", function() {
  document.getElementById("modale-detail").classList.remove("ouvert");
});

/* Clic sur le fond sombre : ferme la modale */
document.getElementById("modale-detail").addEventListener("click", function(e) {
  if (e.target === this) this.classList.remove("ouvert");
});


/* ================================================================
   7. GESTION DU PANIER
================================================================ */

/* --- Ajouter un plat au panier --- */
function ajouterAuPanier(plat, quantite) {

  /* On vérifie si ce plat est déjà dans le panier */
  const articleExistant = panier.find(function(article) {
    return article.plat.nom === plat.nom;
  });

  if (articleExistant) {
    /* Le plat est déjà dans le panier → on augmente la quantité */
    articleExistant.quantite += quantite;
  } else {
    /* Nouveau plat → on l'ajoute au tableau panier */
    panier.push({ plat: plat, quantite: quantite });
  }

  /* On met à jour l'affichage du panier */
  mettreAJourPanier();
}

/* --- Supprimer un article du panier --- */
function supprimerDuPanier(index) {
  /* splice(index, 1) supprime 1 élément à la position "index" */
  panier.splice(index, 1);
  mettreAJourPanier();
}

/* --- Mettre à jour tout l'affichage du panier --- */
function mettreAJourPanier() {

  /* 1. Calculer le nombre total d'articles */
  const totalArticles = panier.reduce(function(somme, article) {
    return somme + article.quantite;
  }, 0);

  /* 2. Mettre à jour le badge rouge sur le bouton panier */
  document.getElementById("panier-badge").textContent = totalArticles;

  /* 3. Calculer le prix total */
  const prixTotal = panier.reduce(function(somme, article) {
    return somme + (article.plat.prix * article.quantite);
  }, 0);

  document.getElementById("panier-total").textContent =
    prixTotal.toLocaleString() + " FCFA";

  /* 4. Afficher la liste des articles dans le panneau panier */
  const liste = document.getElementById("panier-liste");
  liste.innerHTML = ""; /* vider la liste avant de la remplir */

  if (panier.length === 0) {
    /* Panier vide → afficher un message */
    liste.innerHTML = '<p class="panier-vide">Votre panier est vide.</p>';
  } else {
    /* Créer un élément HTML pour chaque article */
    panier.forEach(function(article, index) {

      const div = document.createElement("div");
      div.className = "article-panier";

      div.innerHTML =
        /* Petite photo */
        '<img class="article-photo" src="' + article.plat.photo + '" alt="' + article.plat.nom + '" />' +
        '<div class="article-info">' +
          '<div class="article-nom">' + article.plat.nom + '</div>' +
          '<div class="article-sous">' +
            article.quantite + ' × ' + article.plat.prix.toLocaleString() + ' FCFA' +
            /* Sous-total de cet article */
            ' = <strong>' + (article.plat.prix * article.quantite).toLocaleString() + ' FCFA</strong>' +
          '</div>' +
        '</div>' +
        /* Bouton supprimer (×) */
        '<button class="article-suppr" data-index="' + index + '">×</button>';

      liste.appendChild(div);
    });

    /* Ajouter les événements de suppression sur les boutons × */
    liste.querySelectorAll(".article-suppr").forEach(function(btn) {
      btn.addEventListener("click", function() {
        /* data-index contient l'index de l'article dans le tableau */
        const i = parseInt(btn.dataset.index);
        supprimerDuPanier(i);
      });
    });
  }
}

/* --- Ouvrir le panneau panier --- */
document.getElementById("btn-panier").addEventListener("click", function() {
  document.getElementById("panier-fond").classList.add("ouvert");
});

/* --- Fermer le panneau panier (bouton ✕) --- */
document.getElementById("panier-close").addEventListener("click", function() {
  document.getElementById("panier-fond").classList.remove("ouvert");
});

/* --- Fermer en cliquant sur le fond sombre --- */
document.getElementById("panier-fond").addEventListener("click", function(e) {
  if (e.target === this) this.classList.remove("ouvert");
});


/* ================================================================
   8. CONFIRMATION DE COMMANDE
================================================================ */
document.getElementById("btn-commander").addEventListener("click", function() {

  /* On vérifie qu'il y a des articles dans le panier */
  if (panier.length === 0) {
    alert("Votre panier est vide !");
    return; /* on arrête la fonction ici */
  }

  /* On construit le récapitulatif de commande */
  let recap = "";
  panier.forEach(function(article) {
    recap += article.quantite + "× " + article.plat.nom + "\n";
  });

  /* Calcul du total */
  const total = panier.reduce(function(s, a) {
    return s + a.plat.prix * a.quantite;
  }, 0);

  /* On affiche le récapitulatif dans la modale de confirmation */
  document.getElementById("confirm-desc").textContent =
    "Votre commande a été transmise à la cuisine :\n" + recap +
    "\nTotal : " + total.toLocaleString() + " FCFA\n\nMerci et bon appétit !";

  /* Fermer le panier et ouvrir la confirmation */
  document.getElementById("panier-fond").classList.remove("ouvert");
  document.getElementById("modale-confirmation").classList.add("ouvert");

  /* Vider le panier après la commande */
  panier = [];
  mettreAJourPanier();
});

/* Fermer la confirmation et revenir au menu */
document.getElementById("confirm-fermer").addEventListener("click", function() {
  document.getElementById("modale-confirmation").classList.remove("ouvert");
});


/* ================================================================
   9. LANCEMENT
   On affiche tous les plats dès que la page est chargée.
================================================================ */
afficherPlats("tous");
