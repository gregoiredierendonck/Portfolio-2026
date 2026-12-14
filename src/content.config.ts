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

// Réalisations tirées des books personnels : un fichier YAML par projet dans
// src/content/realisations/. norauto.yaml → /realisations/norauto/
const realisations = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/realisations' }),
  schema: ({ image }) => {
    const visuel = z.object({ src: image(), alt: z.string() });
    return z.object({
      client: z.string(),
      logo: visuel.optional(), // logo du client, affiché à la place de son nom
      title: z.string(), // première partie du titre, en romain
      titleEnd: z.string().optional(), // suite du titre, en italique
      date: z.string().optional(), // sans date, la mention n'apparaît pas
      role: z.string(),
      mission: z.string().optional(),
      order: z.number(),
      draft: z.boolean().optional(), // true = page non générée
      cover: visuel.extend({ caption: z.string().optional() }),
      intro: z.array(z.string()),
      challenge: z.string().optional(),
      method: z
        .object({
          intro: z.string().optional(),
          // soit une seule liste d'étapes…
          steps: z.array(z.object({ title: z.string(), text: z.string() })).optional(),
          // …soit plusieurs groupes (un texte d'introduction + des étapes)
          groups: z
            .array(
              z.object({
                text: z.string().optional(),
                steps: z.array(z.object({ title: z.string(), text: z.string() })),
              }),
            )
            .optional(),
          outro: z.string().optional(),
          image: visuel.optional(),
        })
        .optional(),
      details: z
        .array(
          z.object({
            title: z.string(),
            titleEnd: z.string().optional(),
            objective: z.string().optional(),
            text: z.array(z.string()),
            image: visuel.optional(),
          }),
        )
        .optional(),
      deliverables: z
        .array(
          visuel.extend({
            title: z.string().optional(), // titre de la section, en romain
            titleEnd: z.string().optional(), // suite du titre, en italique
            caption: z.string().optional(),
          }),
        )
        .optional(),
    });
  },
});

export const collections = { projets, realisations };
