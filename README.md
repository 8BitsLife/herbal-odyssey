# Virtual Herbal Garden

A digital herbarium for AYUSH — browse 40 medicinal plants across Ayurveda,
Yoga, Unani, Siddha, and Homeopathy, each with botanical details, photographs,
an interactive 3D model, and cross-system comparisons. Includes a first-person
3D walking garden, an Ask-Vaidya assistant, quizzes, and five visual themes.

**Planted & tended by** [Gajanan Ji Sarvesh](https://github.com/8BitsLife) and
[Divyansh Shukla](https://github.com/Divyansh1809-sh).

## Run it locally

```bash
cd apps/web
npm install
npm run dev
```

The site runs at `http://localhost:5173`. The 3D walking garden lives at
`/garden/index.html`, served statically from `apps/web/public`.

## Build

```bash
cd apps/web
npm run build   # typecheck + production bundle in dist/
```

## Deploying

The site is a fully static front-end. On Vercel: set the project root to
`apps/web`, build command `npm run build`, output directory `dist` —
`apps/web/vercel.json` provides the SPA fallback rewrite.

> For education, not medical advice. Entries cite CCRAS and the National
> Medicinal Plants Board.
