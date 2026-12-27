# Mon portfolio

Site portfolio statique (HTML / CSS / JS), sans outil à installer, prêt pour **GitHub Pages**.

## Structure

```
index.html      → contenu du site (textes, sections)
style.css       → charte graphique (couleurs en haut du fichier)
script.js       → liste des projets (tableau PROJETS) + animations
assets/
  logo.svg      → logo vectorisé
  favicon.svg   → icône de l'onglet
  projets/      → (à créer) tes visuels
  photo.jpg     → (à ajouter) ta photo
  CV-Meva-Mardjali.pdf → ton CV (déjà ajouté)
```

## Mettre en ligne sur GitHub Pages

1. Crée un compte sur github.com si besoin.
2. Crée un nouveau dépôt **public** nommé `ton-pseudo.github.io` (remplace `ton-pseudo` par ton nom d'utilisateur GitHub).
3. Dans le dépôt : **Add file → Upload files**, glisse **tout le contenu** du dossier (index.html à la racine, pas dans un sous-dossier), puis **Commit changes**.
4. Va dans **Settings → Pages** : Source = *Deploy from a branch*, Branch = `main` / `(root)` → **Save**.
5. Après 1 à 2 minutes, ton site est en ligne sur `https://ton-pseudo.github.io`.

Pour mettre à jour : ré-uploade les fichiers modifiés, le site se met à jour tout seul.

## Ajouter un projet

Dans `script.js`, copie un bloc du tableau `PROJETS` et modifie-le :

```js
{
  titre: "Mon affiche",
  categorie: "print",               // branding | social | print | web | video
  image: "assets/projets/affiche.jpg",
  description: "Petite description du projet.",
  large: false,                      // true = carte sur 2 colonnes
},
```

Conseil : exporte tes images en **JPG ou WebP, ~1600 px de large, moins de 500 Ko** pour que le site reste rapide.
