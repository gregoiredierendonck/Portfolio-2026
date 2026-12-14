import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Une étude de cas = un fichier YAML dans src/content/projets/.
// Le nom du fichier devient l'adresse de la page : laredoute.yaml → /projets/laredoute/
const projets = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projets' }),
  schema: ({ image }) => {
    const visuel = z.object({ src: image(), alt: z.string() });
    return z.object({
      client: z.string(),
      title: z.string(),
      order: z.number(), // position dans la liste des projets
      draft: z.boolean().optional(), // true = projet masqué du site
      cover: visuel, // vignette de la page d'accueil
      hero: visuel, // grande image en tête d'étude de cas
      intro: z.string(),
      sections: z.array(
        z.object({
          title: z.string().optional(),
          text: z.string().optional(), // paragraphes séparés par une ligne vide, HTML simple autorisé
          list: z.array(z.string()).optional(),
          after: z.string().optional(),
          images: z.array(visuel).optional(),
          links: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
        }),
      ),
    });
  },
});

export const collections = { projets };
