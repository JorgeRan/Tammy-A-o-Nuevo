# Happy New Year

A little New Year's web letter: a sealed envelope in the center that opens
into a full letter, surrounded by a floating orbit of your photos and videos
together, on a starry/snowy night background with a countdown to midnight.

## Running it

```bash
npm install
npm run dev
```

Then open the printed `http://localhost:5173` URL in your browser.

## Personalizing it

Everything you'll want to change lives in [src/data/content.js](src/data/content.js):

- `names` — who it's from/to.
- `letter` — the heading, body (separate paragraphs with a blank line), and signature.
- `media` — the list of photos/videos that orbit the letter, each with a `type` (`"image"` or `"video"`), `src`, and optional `caption`.

### Adding your photos and videos

1. Drop your files into [public/media/](public/media).
2. Reference them in `content.js` as `"/media/your-file.jpg"` (or `.mp4`), with the matching `type`.

Until real media is added, each frame shows a 📷/🎬 placeholder so you can see
the layout working.

Videos in the orbit autoplay muted and looped (like a GIF) and have no
controls. Tap any photo or video to expand it in a full-screen lightbox —
there, videos get sound and controls back.

**Tip:** keep orbiting videos short and compressed (a few seconds to maybe
30s, SD/540p resolution) — they loop continuously in the background, so
smaller files load and play far more smoothly. Full-resolution/long clips are
better suited to the expanded lightbox view only.

## Layout notes

- On wide screens, photos orbit the letter in a circle.
- On narrow screens (≤680px), they drop into a wrapped row below the letter
  instead, since there isn't room to orbit cleanly.
- Click the envelope to open/close the letter.
- Click any photo/video to expand it; click the backdrop, the ✕, or press
  Escape to close.

## Building for deployment

```bash
npm run build
```

This outputs a static site to `dist/`, which you can deploy anywhere that
serves static files (GitHub Pages, Netlify, Vercel, etc.).

## Deploying to GitHub Pages

This repo is set up to auto-deploy via [.github/workflows/deploy.yml](.github/workflows/deploy.yml):
on every push to `main`, it builds the site and publishes `dist/` to GitHub Pages.

**One-time setup** (if you haven't already):

1. On GitHub, go to the repo's **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions** (not
   "Deploy from a branch").
3. Push to `main` (or go to the **Actions** tab and run the "Deploy to GitHub
   Pages" workflow manually). The site will be published at
   `https://<your-username>.github.io/<repo-name>/`.

If you rename or fork this repo, update the `base` path in
[vite.config.js](vite.config.js) to match the new repo name (it must be
`/your-repo-name/`), otherwise the page will load blank because assets will
be requested from the wrong path.
