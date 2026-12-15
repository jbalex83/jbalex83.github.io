# Mon Site

Site web statique de 4 pages (Accueil, À propos, Projets, Contact), en HTML, CSS et JavaScript, sans dépendance.

## Structure

```
index.html      Accueil
a-propos.html   À propos
projets.html    Projets
contact.html    Contact
style.css       Styles (thème clair/sombre automatique, responsive)
script.js       Menu mobile, année du pied de page, formulaire
.nojekyll       Désactive Jekyll sur GitHub Pages
```

## Mise en ligne sur GitHub Pages

1. Créez un dépôt sur GitHub (par exemple `mon-site`).
2. Envoyez-y tous les fichiers de ce dossier :
   ```bash
   git init
   git add .
   git commit -m "Premier commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE-PSEUDO/mon-site.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Build and deployment**, choisissez **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. Après une minute environ, le site est disponible sur `https://VOTRE-PSEUDO.github.io/mon-site/`.

## À personnaliser

- Textes, nom et projets dans les 4 fichiers `.html`.
- Votre adresse e-mail dans `contact.html` et `script.js` (cherchez `votre.email@exemple.fr`).
- Votre pseudo GitHub dans `contact.html`.
- Couleurs : variables en haut de `style.css`.
