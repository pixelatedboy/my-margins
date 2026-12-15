# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Internationalization (fa / en)

The blog is two independent blogs sharing one design: Persian (RTL) at the site root, English (LTR) under `/en/`.

- **UI strings**: `src/i18n/ui.ts` (one dictionary per language). Language config lives in `src/i18n/config.ts`.
- **Content**: `src/content/post/<lang>/` and `src/content/page/<lang>/`. Each language has its own posts/pages; the filename is the URL slug.
- **Pages**: the real page code is in `src/views/`. `src/pages/*` (fa) and `src/pages/en/*` (en) are thin wrappers that pass `lang`.
- **Language switcher**: links to the same page in the other language if it exists (same slug), otherwise to the other home page.
- **Adding a post in both languages**: create the file in both `post/fa/` and `post/en/` with the same filename to connect them.
- **Direction**: use logical CSS (`margin-inline-start`, `text-align: start`, Tailwind `ps-*`/`text-start`) and `--flow` for hover nudges so styles work in both directions.
