# suryavivek

Personal site. Astro 7 + Tailwind 4, deployed to Cloudflare.

- **Content:** everything on the home page (work, path, tools, links) lives in `src/consts.ts`.
- **Writing:** drop `.md`/`.mdx` files in `src/content/blog/`. The Writing section shows up on the home page once a post exists.
- **Theme:** single dark theme; colour tokens are at the top of `src/styles/global.css`.

```sh
pnpm install
pnpm dev      # localhost:4321
pnpm build
pnpm deploy   # build + wrangler deploy
```
