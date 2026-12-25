# sutisna.com

The source of [sutisna.com](https://sutisna.com), my personal blog about work and life in Sweden.
A fast, fully static site in Indonesian and English, **powered by [Sawala Cloud](https://sawala.cloud)**.

## Powered by Sawala Cloud

[Sawala Cloud](https://sawala.cloud) is a set of managed products that work together, from CMS to hosting. This site uses three of them:

| Product | What it does here |
|---|---|
| [**Kontena**](https://sawala.cloud/products/kontena), headless CMS | Every post is written, translated and published in Kontena. The build reads them through its API with [`@sawala/kontena-client`](https://www.npmjs.com/package/@sawala/kontena-client). |
| [**Berkasna**](https://sawala.cloud/products/berkasna), file and media storage | Stores and serves the cover images of the posts. |
| [**Kodena**](https://sawala.cloud/products/kodena), hosting | Hosts the finished site on `sutisna.com`, with HTTPS. One command deploys it: `kodena deploy --static`. |

There are no servers or databases to look after, and no Markdown files to commit to publish a post.

New to Sawala Cloud? [See all products](https://sawala.cloud/products), [read the docs](https://docs.sawala.cloud) or [sign up](https://sawala.cloud/sign-up).

## How it works

```mermaid
flowchart LR
  A[Write a post<br>in Kontena] --> B[Run the Deploy<br>workflow]
  B --> C[Next.js builds<br>static pages]
  C --> D[Kodena puts<br>them live]
  E[Cover images<br>in Berkasna] --> D
```

- **Static:** every page is built ahead of time, so visitors never wait for the CMS.
- **Safe to publish:** if Kontena can't be reached or returns no posts, the build stops and the live site stays as it is.
- **Quick:** publishing takes about a minute.

Built with [Next.js](https://nextjs.org) (static export), [Tailwind CSS](https://tailwindcss.com) and TypeScript.

## Run it locally

You need Node.js 22.18 or newer, and a Kontena project with a read key.

```
npm install
cp .env.example .env.local   # then fill in KONTENA_PROJECT_ID and KONTENA_API_KEY
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Fetch the posts and run the site locally |
| `npm run build` | Fetch the posts and build the site into `out/` |
| `npm run typecheck` | Check the types |

## Publish

After publishing or editing a post in Kontena, run the [**Deploy** workflow](../../actions/workflows/deploy.yml). It needs three repository secrets: `KONTENA_PROJECT_ID`, `KONTENA_API_KEY` and `KODENA_TOKEN`.

## The old site

Until December 2026 this blog ran on Eleventy and GitHub Pages. That version is kept in [`archive/`](archive/).
