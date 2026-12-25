# Technowle Web Solutions

Site vitrine de Technowle., agence de développement web et mobile basée à
Pointe-Noire (République du Congo).

**Stack** : [Astro](https://astro.build) en génération statique, Tailwind CSS,
et une base de données + edge function Supabase pour le formulaire de contact.

Le site est entièrement pré-rendu en HTML au build : aucun contenu ne dépend de
JavaScript côté navigateur, ce qui le rend lisible par Google comme par les
robots des réseaux sociaux (qui, eux, n'exécutent pas de JS).

## Développement

Il faut Node.js et npm — [installation via nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
npm install
npm run dev        # serveur de développement
```

| Commande          | Effet                                              |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Serveur de développement avec rechargement à chaud  |
| `npm run build`   | Génère le site statique dans `dist/`                |
| `npm run preview` | Sert le résultat du build en local                  |
| `npm run check`   | Vérification des types sur les fichiers `.astro`    |
| `npm test`        | Build le site puis valide le HTML produit           |

## Variables d'environnement

À définir dans `.env` et sur la plateforme d'hébergement. Le préfixe `PUBLIC_`
est obligatoire : c'est ce qui autorise Astro à exposer la valeur au navigateur.

```
PUBLIC_SUPABASE_URL=
PUBLIC_SUPABASE_PUBLISHABLE_KEY=
PUBLIC_SUPABASE_PROJECT_ID=
```

## Structure

```
src/
  pages/        une page = une route (index.astro, 404.astro)
  layouts/      BaseLayout.astro — <head>, métadonnées SEO, JSON-LD
  components/
    sections/   les six sections de la page d'accueil
    decorative/ formes de fond animées en CSS
    illustrations/
  styles/       global.css — thème Tailwind et animations
supabase/       edge function du formulaire de contact (Deno)
drizzle/        schéma de la table contact_submissions
```

## Référencement

- Contenu entièrement présent dans le HTML servi, sans exécution de JS
- Balises Open Graph et Twitter Card complètes, avec image `public/og-image.png`
- URL canonique et données structurées `Organization` (schema.org)
- `sitemap-index.xml` généré au build, déclaré dans `robots.txt`
- Images converties en WebP et servies en `srcset` responsive

Les tests de `src/test/` s'exécutent sur le HTML réellement produit par le
build : ils échouent si une balise SEO ou un contenu de section disparaît.
