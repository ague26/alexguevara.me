# alexguevara.me

Personal portfolio of Alexander Guevara — full-stack & Shopify developer.

Built with Next.js (static export) and deployed on Netlify.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build    # writes the static site to out/
npm start        # serves out/ locally
```

## Editing content

Almost all text — stats, projects, experience, quotes, skills — lives in `app/data.js`.
Images and the résumé PDF live in `public/`.

## Contact form

The form uses [Netlify Forms](https://docs.netlify.com/forms/setup/). Submissions show up in the
Netlify dashboard under **Forms → contact**; turn on email notifications there.
