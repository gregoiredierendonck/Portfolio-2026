# Portfolio de Grégoire Dierendonck

Site en ligne : https://www.gregoiredierendonck.fr

Le site est construit avec [Astro](https://astro.build) et publié automatiquement sur GitHub Pages
à chaque `git push` sur la branche `main`.

## Travailler sur le site

Prérequis : [Node.js](https://nodejs.org) 22 ou plus récent (24 recommandé, comme sur GitHub) (la version LTS suffit).

```bash
npm install        # une seule fois, installe les dépendances
npm run dev        # aperçu local sur http://localhost:4321, mis à jour à chaque modification
npm run build      # compile le site dans dist/ (facultatif : GitHub le fait pour toi)
npm run preview    # affiche la version compilée
```

## Mettre en ligne

```bash
git add .
git commit -m "Description de la modification"
git push
```

Le workflow `.github/workflows/deploy.yml` compile puis publie le site en une à deux minutes.
Le suivi se fait dans l'onglet **Actions** du dépôt GitHub.

Réglage à faire une seule fois sur GitHub : **Settings › Pages › Build and deployment › Source** =
**GitHub Actions**. Le nom de domaine personnalisé se règle dans la même page (champ **Custom domain**).

## Où modifier quoi

Le site est une page unique. Sa direction artistique s'inspire du CV Figma « CV-2026 » : bleus du CV,
« G. » de signature utilisé comme élément graphique, titres en Instrument Serif et textes en Outfit.

| Je veux modifier…                                        | Fichier                             |
| -------------------------------------------------------- | ----------------------------------- |
| Poste, accroche, expertises, compétences, parcours, etc. | `src/data/site.ts`                  |
| Logos des références                                     | `public/logos/` + `src/data/site.ts` (`references`) |
| Coordonnées, lien LinkedIn                               | `src/data/site.ts` (objet `site`)   |
| Le « G. » de signature (complet, corps, point)           | `src/assets/cv/`                    |
| Mon CV en PDF                                            | `public/gregoiredierendonck-cv.pdf` |
| Les couleurs et les typographies                         | `src/styles/global.css`             |
| La mise en page                                          | `src/pages/index.astro`             |

### Études de cas (mises de côté)

Les huit études de cas restent dans `src/content/projets/` (textes YAML et images) avec leur
gabarit `src/pages/projets/[slug].astro`, mais aucune page n'est générée tant que
`showProjects` vaut `false` dans `src/data/site.ts`. Pour les réintégrer : passer `showProjects`
à `true`, ajouter une section qui les liste sur l'accueil, adapter le style du gabarit aux
couleurs actuelles, et faire pointer à nouveau `public/projets/*.html` vers `/projets/<projet>/`.

## Anciennes adresses

Les pages `.html` de l'ancien site (Middleman, jusqu'en 2022) redirigent vers l'accueil grâce
aux fichiers de `public/` (par exemple `public/profil.html`). L'ancien code source est conservé
dans le dépôt [Portfolio](https://github.com/gregoiredierendonck/Portfolio).
