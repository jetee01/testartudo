# Ivachuk Twitch commands

The Next.js source is in `next-app/`. It uses static export; the build copies
the generated website into the repository-root `pages/` directory:

```sh
cd next-app
npm ci
npm run build
```

Deploy the repository-root `worker.js` as a Cloudflare Worker. It serves
`pages/index.html` and proxies the generated `pages/_next/static/` assets from
this repository's `main` branch.
