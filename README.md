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
| Section « Pour qui » (4 activités et leurs exemples) | `audiences` |
| Étapes de la méthode, préparation du devis | `steps`, `quotePreparation` |
| Présentation « Qui est derrière Nour Web » | `about.bio` |
| Questions fréquentes | `faq` (`confirmed: true` pour publier une réponse) |
| Mentions légales | `legal` |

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
  layout.tsx                   structure commune : polices, en-tête, pied de page, SEO
  page.tsx                     page d'accueil (assemble les sections)
  globals.css                  palette de couleurs et styles de base
  mentions-legales/page.tsx    mentions légales
  api/devis/route.ts           réception des demandes de devis
  icon.png, opengraph-image.png  icône d'onglet et image d'aperçu sur les réseaux sociaux
  robots.ts, sitemap.ts        informations pour les moteurs de recherche
  not-found.tsx                page « 404 »
src/components/
  layout/                      en-tête, pied de page, logo
  home/                        sections de l'accueil (hero, pour qui + démos, méthode, FAQ…)
  illustrations/               illustrations SVG dessinées pour les démonstrations
  pricing/                     offres, guide de choix et cartes (carrousel sur téléphone)
  contact/                     section et formulaire de devis
  ui/styles.ts                 styles des boutons et titres partagés
  ui/Draft.tsx                 badges « À compléter » (affichés seulement en développement)
src/lib/
  site-config.ts               TOUTES les informations modifiables
  seo.ts                       titres et descriptions pour Google
  quote.ts                     règles de validation du formulaire
```

## Formulaire de devis

Le formulaire a 4 champs (nom, e-mail ou WhatsApp, formule, projet). Il vérifie les champs dans le navigateur et sur le serveur, puis envoie la demande à `/api/devis`.
**Aucun service d'envoi n'est encore branché** : la route répond « non configuré » et le visiteur voit « L'envoi par formulaire n'est pas encore activé » (avec un lien WhatsApp dès que le numéro est renseigné). À configurer avant la mise en ligne.
Pour recevoir les demandes, il faudra choisir un service d'envoi d'e-mails, puis compléter la fonction `deliverQuote` dans `src/app/api/devis/route.ts`.
La clé de ce service se met dans `.env.local` (sur le PC) et dans les variables d'environnement Vercel, **jamais dans le code**. Voir `.env.example`.

## Mesure

Aucun outil de suivi n'est installé. Les boutons importants portent un attribut `data-cta` (ex. `hero-devis`, `offre-vitrine`, `formulaire-envoyer`) pour pouvoir mesurer les clics plus tard, si vous choisissez un outil.
