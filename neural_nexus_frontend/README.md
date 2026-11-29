# Neural Nexus Strategies — website

A minimal static marketing site for Sovereign Personal Intelligence / Mnemis.

- **Stack:** Next.js 14 with `output: "export"` and Tailwind. No backend, database or API routes.
- **Build:** `npm run build` writes plain static files to `out/`.
- **Serve:** `npm start` runs `serve out` on `$PORT`. Railway uses `railway.toml`.
- **Old URLs:** `/blog`, `/services/*`, `/case-studies` and others redirect via `public/serve.json`.
- **Contact:** the email link is set in `src/lib/site.ts` (`CONTACT_EMAIL`).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && PORT=4173 npm start
```

The previous full-stack site (Django backend, blog, case studies, services CMS) is preserved
at git tag `archive/full-stack-2026-11`.
