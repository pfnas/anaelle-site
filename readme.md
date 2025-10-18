1/Structure du projet et utilisation du site

manga-site/
│
├── index.html              → Page d’accueil
├── galerie.html            → Page galerie (avec tes images)
│
├── css/
│   └── style.css
│
├── js/
│   └── galerie.js
│
└── images/
    ├── naruto1.jpg
    ├── onepiece2.jpg
    ├── demon_slayer3.jpg
    └── ...
_______________________________________________________________________________________________________________

2/Utilisation

🧩 Fonctionnement
    Tu places tes photos dans le dossier images/.
    Le fichier galerie.js lit ce dossier (ou une liste prédéfinie d’images) et les affiche automatiquement sur la page.
    Tu pourras ensuite ajouter :
    un titre ou une légende sous chaque image,
    un effet manga au survol (zoom, cadre noir/blanc, bulle de texte, etc.),
et plus tard, un système de tri (par série, personnage, etc.).
_______________________________________________________________________________________________________________

anaelle-site/
│
├── index.html
├── galerie.html
├── photos.json   👈 le fameux fichier
│
├── album_photo/
│   ├── photo1.jpg
│   ├── photo2.webp
│   ├── photo3.png
│
├── css/
│   └── style.css
│
└── js/
    └── galerie.js

_______________________________________________________________________________________________________________
B/utilisation

⚠️ Le point clé

GitHub Pages ne permet pas au navigateur de “voir” ce qu’il y a dans ton dossier album_photo/ sans aide,
car il ne fait pas tourner de code serveur.

C’est comme si ton site sur GitHub pouvait montrer des fichiers,
mais pas regarder ce qu’il y a dans un dossier.

💡 Donc, pour que ton site puisse afficher toutes les images sans jamais toucher le code,
il faut un petit script serveur (par exemple en Node.js ou PHP)
hébergé ailleurs que sur GitHub Pages.

Mais bonne nouvelle :
👉 on peut te faire une solution hybride ultra simple, parfaite pour ton client.

🧩 Solution recommandée : site “vitrine + galerie automatique” hébergé ailleurs que GitHub Pages
(mais avec GitHub pour les fichiers de test)

Principe :

Tu continues à travailler et tester sur GitHub Pages (le code, le design, les textes).

Et quand tu voudras que la galerie soit automatique,
on déploiera le même site sur un petit hébergement gratuit qui supporte le code serveur.

Par exemple :

Render.com (gratuit et facile à connecter avec GitHub)

Vercel (même principe, gratuit)

ou Netlify Functions

💻 Ce que ça permet

Sur cet hébergement, on ajoutera un tout petit script (invisible pour ton client)
qui va automatiquement :

scanner ton dossier album_photo/

envoyer la liste des images à ta page

afficher le tout automatiquement

Ainsi :

Ton client n’a qu’à glisser/supprimer des images dans album_photo/

Et la galerie se met à jour toute seule 😍

Aucune ligne de code à modifier, jamais

🎯 Comment on procède concrètement

Si tu veux, je peux te faire :

✅ Une version GitHub Pages pour le design et la mise en ligne test (vitrine)

🚀 Une version avec galerie automatique, prête à déployer sur Render ou Vercel
→ sans rien changer à ton code existant

👉 Pour ça, j’ai juste besoin de 2 petites infos :

Tu veux que je prépare le script automatique (Node.js) pour la galerie ?
(tu n’auras rien à coder, je te dirai juste comment le connecter à GitHub)

Tu préfères qu’on le mette sur Render, Vercel, ou un autre hébergeur gratuit ?

Dès que tu me réponds, je te prépare le dossier complet,
et tu n’auras plus jamais à modifier le code pour ajouter / retirer des images 💪