# Projet d'accueil – Zaineb Herbag

Site vitrine statique (HTML / CSS / JavaScript, sans build) présentant le projet d'accueil d'une assistante maternelle agréée à Antony (92160).

## Structure

```
index.html
css/style.css
js/main.js
assets/images/
  hero-accueil.jpg        (visuel d'en-tête)
  espace-jeux.jpg         (photo – espace de jeux)
  espace-change.jpg       (photo – espace de change)
  dortoir.jpg             (photo – dortoir)
  eveil-activites.jpg     (visuel – éveil)
  sorties-promenade.jpg   (visuel – sorties)
  favicon.svg
```

Tous les chemins sont **relatifs** : le site fonctionne à la racine d'un domaine comme dans un sous-dossier GitHub Pages (`https://utilisateur.github.io/nom-du-depot/`).

## Publier sur GitHub Pages

1. Créez un dépôt GitHub (par ex. `projet-accueil`) et déposez-y **tout le contenu de ce dossier** (`index.html` doit être à la racine du dépôt).
2. Dans le dépôt : **Settings → Pages**.
3. Sous **Build and deployment**, choisissez **Source : Deploy from a branch**.
4. Sélectionnez la branche `main` et le dossier `/ (root)`, puis **Save**.
5. Après une à deux minutes, le site est en ligne à l'adresse indiquée en haut de la page Pages.

## À compléter avant publication

- **Téléphone et e-mail** : section `#contact` de `index.html` (cherchez `À COMPLÉTER`).
- **Photos** : pour remplacer une photo, gardez le même nom de fichier dans `assets/images/` (ou modifiez la balise `<img>` correspondante). Format conseillé : JPG, 1200 px de large maximum.
- **Vérifier l'orthographe du nom** : le site utilise « Herbag », comme dans le `.md` et la présentation officielle.

## Impression / PDF

Le bouton « Imprimer / PDF » ouvre la boîte de dialogue d'impression du navigateur (choisissez « Enregistrer au format PDF »). Une feuille de style dédiée masque la navigation et optimise la mise en page A4.

## Design et interactions

- **Formes** : l'arche, le disque et le bloc (comme les jouets en bois du visuel d'en-tête) structurent la page. Tout est en CSS, sans image supplémentaire.
- **Polices** : Fraunces (titres) et Plus Jakarta Sans (texte), chargées depuis Google Fonts dans `index.html`.
- **Journée type** : onglets accessibles au clavier (flèches, Début, Fin). La fenêtre change de ciel et de soleil via `data-moment` sur `#journee`.
- **Vigilance** : accordéons `<details>`, avec un bouton « Tout déplier ».
- **Documents à préparer** : liste à cocher, mémorisée dans le navigateur du visiteur (`localStorage`, clé `zh-documents-prets`).
- **Impression / PDF** : tout est déplié et visible automatiquement (onglets, accordéons, animations).
- **Mouvement réduit** : avec `prefers-reduced-motion`, les animations sont désactivées.

