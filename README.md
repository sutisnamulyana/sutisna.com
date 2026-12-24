# sutisna.com

Source of [sutisna.com](https://sutisna.com): a static site built with Next.js and Tailwind.
Posts are written in Kontena and fetched at build time.

```
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # run locally
npm run build                # build into out/
npm run typecheck
```

To publish changes, run the **Deploy** workflow under Actions.

The old Eleventy site is in [`archive/`](archive/).
