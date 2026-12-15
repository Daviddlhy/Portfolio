# Portfolio de David Delhaye

Site personnel construit avec Next.js, TypeScript et Tailwind CSS. Toutes les informations professionnelles sont regroupées dans un seul fichier : `src/data/content.ts`.

## 1. Installer Node.js

Node.js est le programme qui permet d’exécuter Next.js sur votre ordinateur. `npm` est l’outil installé avec Node.js pour télécharger les dépendances du projet.

1. Ouvrez [nodejs.org](https://nodejs.org/).
2. Téléchargez la version **LTS**, c’est-à-dire la version stable recommandée.
3. Lancez l’installation avec les options proposées par défaut.
4. Ouvrez un terminal et vérifiez l’installation :

```bash
node --version
```

La version affichée doit être au minimum `20.9.0`.

Vérifiez ensuite que npm est disponible :

```bash
npm --version
```

## 2. Installer les dépendances

Dans le terminal, placez-vous dans le dossier du projet, puis lancez :

```bash
npm install
```

Cette commande lit `package.json` et télécharge Next.js, React, Tailwind CSS et Lucide. Elle crée un dossier `node_modules` qu’il ne faut pas modifier manuellement.

## 3. Lancer le site localement

Dans le dossier du projet, lancez :

```bash
npm run dev
```

Cette commande démarre le serveur de développement. Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur.

Les modifications apparaissent automatiquement après l’enregistrement d’un fichier.

Pour démarrer le site et l’ouvrir automatiquement dans **Brave**, utilisez plutôt :

```bash
npm run brave
```

N’ouvrez pas un fichier `index.html` directement dans Brave : ce portfolio utilise Next.js et doit être affiché depuis l’adresse locale ouverte par cette commande.

Le portfolio se parcourt avec un défilement naturel. Les liens du menu mènent aux sections et le menu indique la section visible. Les liens directs et les boutons précédent/suivant du navigateur conservent le fonctionnement natif des ancres. Le menu mobile utilise une fenêtre modale native : Échap le ferme et le focus reste à l’intérieur tant qu’il est ouvert.

Dans le parcours professionnel, les missions utilisent des accordéons natifs, accessibles avec Entrée et Espace. Plusieurs expériences peuvent rester ouvertes.

Pour prévisualiser la version de production :

```bash
npm run build
npm run start
```

`npm run start` sert le dossier `out` sur `http://127.0.0.1:3000`. La variable `PORT` permet de choisir un autre port.

## 4. Arrêter le serveur

Revenez dans le terminal où le serveur fonctionne, puis appuyez sur :

```text
Ctrl + C
```

Cette combinaison arrête le serveur local. Elle ne supprime aucun fichier.

## 5. Modifier le contenu

Ouvrez uniquement :

```text
src/data/content.ts
```

Ce fichier ressemble à un dictionnaire Python ou à un fichier JSON. Les commentaires indiquent clairement où modifier le profil, les expériences, les compétences, les formations et le contact.

Conservez les virgules, les guillemets et les noms de propriétés. Modifiez seulement les valeurs placées entre guillemets.

## 6. Ajouter une expérience

Dans `src/data/content.ts`, repérez le tableau `experiences`.

1. Copiez un objet complet compris entre `{` et `}`.
2. Collez-le à l’endroit souhaité dans le tableau.
3. Modifiez `role`, `company`, `location`, `period` et `missions`.
4. Séparez deux objets par une virgule.

Chaque mission est une ligne entre guillemets dans le tableau `missions`.

## 7. Supprimer une compétence

Dans `src/data/content.ts`, repérez le tableau `skills`, puis la catégorie concernée.

Exemple :

```ts
items: ["Docker", "Azure DevOps", "Azure Pipelines", "Git"],
```

Supprimez la compétence avec ses guillemets et la virgule voisine. Ne supprimez pas les crochets `[` et `]`.

## 8. Espace Projets

L’espace Projets présente **Riftlab AI** : ingestion Riot Games avec Python/Azure Functions, stockage Azure Blob, transformations Snowflake/dbt et dashboard Streamlit. Le descriptif est fondé sur le README et les composants du dépôt local `riftlab-ai`.

Le tableau `projects` dans `src/data/content.ts` contient le nom, la catégorie, le descriptif, les étapes du traitement et un détail technique. Les expériences conservent uniquement leurs dates ; aucun résultat chiffré non vérifié n’est ajouté.

La certification **Claude Certified Associate – Foundations** est affichée sur l’accueil et dans la section Formation. L’objet `certification` de `src/data/content.ts` regroupe son intitulé, le visuel officiel, la description et le lien vers le badge personnel Credly.

## 9. Espace Photographie

L’espace Photographie contient une rubrique **Voyage au Japon** alimentée par `japanTravel` dans `src/data/content.ts`.

Les originaux sont `public/profile.jpeg`, `public/japon-feuillage.jpg` et `public/japon-lanterne.jpg`. Le portrait utilise le JPEG d’origine en couleur. Pour les photos du Japon, le site sert les variantes WebP depuis `public/images`, selon la taille de l’écran. Après remplacement d’un original, lancez `npm run images:optimize` et versionnez les variantes générées. Les largeurs sont partagées avec `next.config.ts`. Pour modifier un titre, une légende ou un texte alternatif, éditez l’objet `japanTravel`.

## 10. Modifier les coordonnées

Dans `src/data/content.ts`, repérez `profile`. Les coordonnées affichées dans `contactItems` reprennent automatiquement ces informations.

- `email` contient l’adresse e-mail.
- `linkedin` contient l’adresse complète du profil LinkedIn.
- `location` contient la localisation.
- `workMode` contient le mode de travail.

Mettez également à jour les valeurs correspondantes dans `contactItems` afin que les liens et les textes affichés restent identiques.

## 11. Changer la couleur principale

Ouvrez `src/app/globals.css`. Au début du fichier, repérez :

```css
--accent: #a63f3e;
```

La variable `--accent` définit le terracotta des liens et des boutons. Les variables `--wave`, `--paper` et `--ink` règlent le motif rose, le fond et le texte.

## 12. Remplacer le CV

1. Préparez le nouveau CV au format PDF.
2. Nommez-le exactement `CV_DELHAYE.pdf`.
3. Placez-le dans le dossier `public`.
4. Acceptez le remplacement de l’ancien fichier.

Le lien `/CV_DELHAYE.pdf` continuera ainsi de fonctionner sans modifier le code.

## 13. Vérifier le site avant publication

Exécutez d’abord le contrôle du code :

```bash
npm run lint
```

Cette commande signale les erreurs de qualité ou d’accessibilité détectables automatiquement.

Vérifiez ensuite les types TypeScript :

```bash
npm run typecheck
```

Enfin, créez la version de production :

```bash
npm run build
```

Les trois commandes doivent se terminer sans erreur. Vérifiez également le rendu mobile et bureau, la navigation au clavier et les liens avant publication.

## 14. Déployer sur Azure Static Web Apps

Le dépôt est relié à la ressource Azure Static Web Apps `Portfolio`. La GitHub Action située dans `.github/workflows` utilise Node.js 24, installe les dépendances avec `npm ci`, exécute ESLint et TypeScript, puis construit une exportation statique Next.js dans le dossier `out`. Azure publie cet export après réussite des contrôles, sans reconstruire l’application.

L’URL de référence est centralisée dans `src/lib/site-url.ts`, avec l’adresse Azure existante comme valeur par défaut. `NEXT_PUBLIC_SITE_URL` peut la remplacer lors d’un changement de domaine. Elle alimente la canonique, les métadonnées de partage, le sitemap et robots.txt.

Chaque mise à jour envoyée sur la branche `main` déclenche un nouveau déploiement. Le site de production est disponible à l’adresse [thankful-bay-02bde2103.2.azurestaticapps.net](https://thankful-bay-02bde2103.2.azurestaticapps.net/).

## 15. Récupérer de futures modifications avec Git

Vérifiez d’abord la branche active :

```bash
git branch --show-current
```

Récupérez ensuite les modifications du dépôt distant :

```bash
git pull
```

`git pull` télécharge puis applique les nouveaux changements. Enregistrez ou validez vos modifications locales avant cette commande pour éviter les conflits.

## 16. Revenir en arrière en cas d’erreur

Pour annuler les modifications non enregistrées dans Git sur le fichier de contenu :

```bash
git restore src/data/content.ts
```

Attention : cette commande efface les modifications locales non validées de ce fichier.

Pour annuler proprement une modification déjà enregistrée dans Git, affichez l’historique :

```bash
git log --oneline
```

Copiez l’identifiant de la modification à annuler, puis utilisez :

```bash
git revert IDENTIFIANT
```

`git revert` crée une nouvelle modification qui annule l’ancienne sans réécrire l’historique.

## Fichiers principaux

- `src/data/content.ts` : toutes les informations affichées.
- `src/app/globals.css` : couleurs et styles globaux.
- `src/components/portfolio/FluidPortfolio.tsx` : assemblage des sections.
- `src/components/portfolio/Hero.tsx` : portrait, badge Credly et technologies principales.
- `src/components/portfolio/PortfolioSections.tsx` : contenu rendu côté serveur et accordéons natifs.
- `src/components/portfolio/Header.tsx` : suivi de la section visible et menu mobile accessible.
- `src/components/portfolio/SectionHeading.tsx` : titres de section.
- `src/lib/site-url.ts` : URL commune au référencement.
- `src/lib/image-loader.ts` : choix des variantes d’image statiques.
- `public/profile.jpeg` : photo de profil.
- `public/CV_DELHAYE.pdf` : CV téléchargeable.
- `package.json` : commandes et liste des dépendances.
