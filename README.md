# Mini-site V1 — Fiduciaire IA

Livrable web de la séance 18, adapté au cadrage local de **Fiduciaire IA**.

## Ouvrir le site

Ouvrir `index.html` dans un navigateur récent. Le site est statique et ne nécessite ni installation ni dépendance externe.

## Structure

```text
mini-site-v1_RACHIDA/
├── index.html
├── solution.html
├── fonctionnement.html
├── controle.html
├── contact.html
├── css/styles.css
├── js/app.js
├── assets/images/
├── fiche-entree-mini-site-v1.md
├── rapport-execution-prompts-18.md
├── preuve-18-mini-site-v1.md
└── README.md
```

Les documents de cadrage et de preuve associés se trouvent à la racine du dépôt :

- `fiche-entree-mini-site-v1.md` ;
- `rapport-execution-prompts-18.md` ;
- `preuve-18-mini-site-v1.md`.

## Rôle des fichiers

- `index.html` porte le contenu et la structure sémantique ;
- `css/styles.css` définit l’identité visuelle et l’adaptation aux écrans ;
- `js/app.js` gère le menu mobile et la validation locale du formulaire ;
- `assets/images/` recevra uniquement des visuels autorisés.

## Périmètre de la démonstration

- accueil et présentation de la proposition de valeur ;
- page détaillée de la solution ;
- page du parcours de fonctionnement ;
- page consacrée au contrôle humain et à la traçabilité ;
- page de demande de démonstration locale ;
- parcours import, analyse, contrôle et export ;
- rappel de la validation humaine obligatoire ;
- navigation responsive ;
- formulaire de démonstration simulé, sans envoi de données.

## Données et sécurité

Le site ne collecte et ne transmet aucune donnée. Le formulaire est une interaction locale de démonstration. Ne pas y saisir de donnée client réelle. Toute connexion future à un service d’envoi devra faire l’objet d’une validation de sécurité et de conformité.

## Contrôle humain requis

Les textes, coordonnées publiques, mentions légales, choix visuels et éventuels formulaires connectés doivent être relus et validés avant publication.

## Tests

Les chemins, ancres, identifiants et libellés ont été contrôlés statiquement. Les tests visuels, clavier, console, zoom et multi-navigateurs restent à exécuter humainement et à consigner dans `preuve-18-mini-site-v1.md`.

## Publication

Ce livrable est local et n’est pas publié. Une publication nécessitera la validation métier, graphique, juridique et technique.
