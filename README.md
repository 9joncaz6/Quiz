# Movie Explorer

Movie Explorer est une application web permettant de rechercher des films via l’API OMDb, d’afficher leurs détails et de gérer une liste de favoris enregistrée en local. Le projet a été réalisé dans un cadre pédagogique et met en avant une interface moderne, responsive et agréable à utiliser.

## Présentation du projet
L’application fonctionne entièrement côté client (HTML, CSS, JavaScript) et permet à l’utilisateur de rechercher un film, consulter ses informations détaillées, l’ajouter aux favoris, basculer entre un thème clair et sombre, et naviguer entre plusieurs pages (accueil, détails, favoris). Les données proviennent de l’API OMDb.

## Fonctionnalités principales
- Recherche de films avec affichage sous forme de grille responsive  
- Page de détails complète : titre, année, genre, durée, note IMDB, résumé, poster  
- Ajout aux favoris avec stockage dans localStorage  
- Page dédiée aux favoris avec suppression possible  
- Modale personnalisée pour confirmer les actions  
- Effet visuel “Netflix” sur la description (blur + fond sombre)  
- Thème clair / sombre avec sauvegarde automatique  
- Responsive design (4 → 3 → 2 → 1 colonnes)

## Technologies utilisées
HTML5, CSS3 (Grid, Flexbox, blur, responsive), JavaScript ES Modules, API OMDb, LocalStorage.

## Architecture du projet
/
├── index.html  
├── details.html  
├── favoris.html  
├── controllers/  
│   ├── home.js  
│   ├── details.js  
│   └── favoris.js  
├── models/  
│   └── favorisModel.js  
├── public/  
│   ├── css/style.css  
│   ├── js/theme.js  
│   └── assets/background.jpg  
└── README.md

## Installation et lancement
Aucun backend n’est nécessaire. Pour lancer le projet :  
1. Télécharger ou cloner le dépôt  
2. Ouvrir le dossier dans VS Code  
3. Lancer un serveur local (ex : Live Server)  
4. Ouvrir index.html dans le navigateur  

## Utilisation
Sur la page d’accueil, l’utilisateur recherche un film et consulte les résultats. Sur la page de détails, il peut lire toutes les informations du film et l’ajouter aux favoris. Une modale confirme l’action. La page des favoris affiche tous les films enregistrés et permet de les supprimer.

## Gestion des favoris
Les favoris sont stockés dans localStorage sous forme de tableau JSON. Exemple :
{
  id: "tt1234567",
  title: "Titre du film",
  poster: "URL du poster"
}

## API utilisée
L’application utilise l’API OMDb : https://www.omdbapi.com  
Requête utilisée :  
https://www.omdbapi.com/?apikey=VOTRE_CLE&i=ID_DU_FILM&plot=full

### À propos de la clé API
Le projet utilise une **clé OMDb gratuite**, fournie dans un cadre pédagogique.  
Cette clé n’est pas sensible :  
- elle n’engendre aucun coût  
- elle peut être régénérée en quelques secondes  
- elle peut être exposée publiquement sans risque majeur  

Note : si vous clonez ce projet, vous pouvez remplacer la clé par la vôtre en vous inscrivant gratuitement sur le site OMDb.

## Améliorations possibles
Pagination, suggestions automatiques, historique de recherche, système de notes, backend pour synchroniser les favoris.

## Auteur
Projet réalisé par Jonathan — 2026 — Formation Développement Web & Mobile.
