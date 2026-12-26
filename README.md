# Nour Web — site vitrine

Site de l'agence Nour Web : une page d'accueil longue (offres, démonstrations, méthode, FAQ, demande de devis) et une page de mentions légales.

Technologies : Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.

## Lancer le site sur votre PC

Dans le terminal de VS Code, depuis `C:\Users\DELL\Projets\nour-web` :

```powershell
npm install      # seulement la première fois, ou après un changement de bibliothèques
npm run dev      # démarre le site sur http://localhost:3000 (ou 3001 si 3000 est occupé)
```

Arrêter le serveur : `Ctrl + C`.

Avant une mise en ligne :

```powershell
npm run lint     # vérifie la qualité du code
npm run build    # construit la version de production (doit réussir sans erreur)
```

## Modifier les textes, prix et coordonnées

Presque tout se trouve dans **`src/lib/site-config.ts`** :

| Ce que vous voulez changer | Où |
|---|---|
| E-mail, WhatsApp, ville, délai de réponse | `contact` |
| Nom de domaine | `url` |
| Formules : public, résultat, inclus, options, délai | `offers` |
| Section « Pour qui » (10 activités et leurs exemples) | `audiences` |
| Étapes de la méthode, préparation du devis | `steps`, `quotePreparation` |
| Présentation « Qui est derrière Nour Web » | `about.bio` |
| Questions fréquentes | `faq` (`confirmed: true` pour publier une réponse) |
| Mentions légales | `legal` |

### Version en arabe marocain (darija)

Le site existe en deux langues : le français sur `/` et l'arabe marocain (lettres arabes, lecture de droite à gauche) sur `/ar`. Un bouton « العربية / Français » dans l'en-tête permet de passer de l'une à l'autre.

- Le contenu en darija (formules, activités, FAQ…) est dans **`src/lib/site-config-ar.ts`**. **Si vous changez un prix ou une formule dans `site-config.ts`, changez-le aussi dans ce fichier.**
- Les textes des boutons, titres et du formulaire, dans les deux langues, sont dans **`src/lib/dictionary.ts`**.
- En arabe, écrivez les montants sans espace (`2000 درهم`) : avec un espace, le sens de lecture inverse les chiffres.
- Les mentions légales restent en français (le lien l'indique en arabe).

### Espaces à compléter : visibles chez vous, masqués en ligne

Une valeur entre crochets, comme `[E-MAIL]`, est une information pas encore fournie.

- Sur votre PC (`npm run dev`), elle apparaît avec un badge **« À compléter »**, **« À valider »** ou **« À décider »**.
- Sur le site en ligne (`npm run build`), le texte correspondant est **masqué automatiquement**.

Pour WhatsApp, écrivez le numéro au format international sans `+` ni espaces (ex. `212600000000`) : les boutons WhatsApp apparaissent automatiquement.
Pour une formule, remplissez `included`, `extras` et `delay` uniquement quand c'est décidé. La liste `toDecide` rappelle les points à trancher (visible seulement sur votre PC).

## Organisation des fichiers

```
public/images/                 logo, symbole du logo, image du hero
src/app/
  (fr)/layout.tsx, (fr)/page.tsx       version française (adresse « / ») et ses polices
  (fr)/mentions-legales/page.tsx       mentions légales
  (ar)/layout.tsx, (ar)/ar/page.tsx    version en arabe marocain (adresse « /ar »), police Cairo
  globals.css                  palette de couleurs et styles de base
  icon.png                     icône d'onglet (opengraph-image.png : aperçu réseaux sociaux, un par langue)
  robots.ts, sitemap.ts        informations pour les moteurs de recherche
  global-not-found.tsx         page « 404 » (français et arabe)
src/components/
  layout/                      en-tête, pied de page, logo, structure commune (RootDocument), animations
  home/                        sections de l'accueil (hero, pour qui + démos, méthode, FAQ…)
  illustrations/               illustrations SVG dessinées pour les démonstrations
  pricing/                     offres, guide de choix et cartes (carrousel sur téléphone)
  contact/                     section et formulaire de devis
  ui/styles.ts                 styles des boutons et titres partagés
  ui/Draft.tsx                 badges « À compléter » (affichés seulement en développement)
src/lib/
  site-config.ts               TOUTES les informations modifiables (français)
  site-config-ar.ts            le même contenu en arabe marocain
  dictionary.ts                textes de l'interface dans les deux langues
  i18n.ts, content.ts          choix de la langue et du contenu
  seo.ts                       titres et descriptions pour Google
  quote.ts                     règles de validation du formulaire
```

## Formulaire de devis

Le formulaire est un parcours en 4 étapes : formule (cartes), projet (activité, objectifs à cocher, description), coordonnées (nom, e-mail ou WhatsApp, avec vérification en direct), puis aperçu du message. Il vérifie chaque étape dans le navigateur, puis **ouvre WhatsApp avec la demande déjà rédigée** vers votre numéro (`contact.whatsapp` dans `site-config.ts`). Le visiteur n'a plus qu'à appuyer sur Envoyer.
- Aucun service externe, aucun compte, aucune clé : rien n'est stocké sur un serveur.
- **Le numéro WhatsApp est indispensable** : tant qu'il n'est pas renseigné, le formulaire affiche « L'envoi de demandes n'est pas encore activé ».
- Le message est construit par `quoteMessage` dans `src/lib/quote.ts`.

## Mesure

Aucun outil de suivi n'est installé. Les boutons importants portent un attribut `data-cta` (ex. `hero-devis`, `offre-vitrine`, `formulaire-envoyer`) pour pouvoir mesurer les clics plus tard, si vous choisissez un outil.
