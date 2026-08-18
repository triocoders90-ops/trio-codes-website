# TRIO CODES 🚀 — Link-in-Bio Site

A free, static, dependency-free link-in-bio site for the TRIO CODES tech-learning brand. Plain HTML/CSS/JS — no build step, no backend, no database, no paid services.

## Project structure

```
trio-codes/
├── index.html          # all page content and structure
├── css/
│   └── style.css       # design tokens, layout, animations
├── js/
│   └── script.js        ← YOU EDIT THIS to change links and current day
├── assets/
│   └── favicon.svg      # "TC" brand mark favicon
└── README.md
```

## 1. Run it locally

No build tools needed. Any of these work:

**Option A — just open the file**
Double-click `index.html`, or open it in your browser via `File > Open`.

**Option B — local server (recommended, avoids browser file:// quirks)**
```bash
cd trio-codes
python3 -m http.server 8000
# visit http://localhost:8000
```

## 2. Where to update your links

Open `js/script.js`. Everything is controlled from the `LINKS` object at the top of the file:

```js
const LINKS = {
  instagram:  "PASTE_INSTAGRAM_URL_HERE",
  threads:    "PASTE_THREADS_URL_HERE",
  github:     "PASTE_GITHUB_URL_HERE",
  linkedin:   "PASTE_LINKEDIN_URL_HERE",
  dsaJourney: "PASTE_DSA_JOURNEY_URL_HERE",
  dsaRoadmap: "PASTE_DSA_ROADMAP_URL_HERE",
  complexity: "PASTE_COMPLEXITY_URL_HERE",
  python:     "PASTE_PYTHON_URL_HERE",
  ai:         "PASTE_AI_URL_HERE",
  projects:   "PASTE_PROJECTS_URL_HERE",
  day01:      "PASTE_DAY01_URL_HERE",
  day02:      "PASTE_DAY02_URL_HERE"
};
```

Replace each `"PASTE_..._URL_HERE"` with a real URL, e.g.:

```js
instagram: "https://instagram.com/triocodes",
```

Any link left as a `PASTE_...` placeholder stays visible on the page but is inert (won't navigate anywhere) instead of breaking as a dead `#` link — so it's safe to deploy before every link is filled in.

## 3. Updating the "100 Days of DSA" progress

Still in `js/script.js`, just under `LINKS`:

```js
const currentDay = 2;
```

Change this one number as you complete each day. The progress bar, percentage, and every "Day XX/100" label on the page recalculate automatically — nothing else needs to change.

To add a new day's card to the "Latest DSA Progress" section, duplicate one `<article class="day-card">...</article>" block in `index.html` and update its content, then add a matching key (e.g. `day03`) to both the `LINKS` object in `script.js` and that new card's `data-link="day03"` attribute.

## 4. Deploying for free — GitHub Pages

1. Create a new GitHub repository (e.g. `trio-codes`).
2. Push this folder's contents to the repository:
   ```bash
   cd trio-codes
   git init
   git add .
   git commit -m "TRIO CODES link-in-bio site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/trio-codes.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set **Branch** to `main` and folder to `/ (root)`, then **Save**.
6. After a minute, your site will be live at:
   `https://YOUR_USERNAME.github.io/trio-codes/`

### Alternative: Netlify or Cloudflare Pages
Both support drag-and-drop deploys of a static folder:
- **Netlify**: [app.netlify.com/drop](https://app.netlify.com/drop) — drag the `trio-codes` folder in.
- **Cloudflare Pages**: create a project, connect your GitHub repo, leave the build command empty and set the output directory to `/`.

## 5. Customizing content

- **Brand copy** (tagline, mission lines, footer) lives directly in `index.html`.
- **Roadmap phases** are in the `<ul id="roadmapTree">` list in `index.html` — edit phase names directly. Phase 11 is intentionally marked "To be designed later"; update its `tree__item--tbd` class and content once it's defined.
- **Colors** are CSS custom properties at the top of `css/style.css` (`:root { --purple: ...; --cyan: ...; }`) — change them there to re-theme the whole site.

## 6. Before you go live — quick checklist

- [ ] All `PASTE_..._URL_HERE` values in `js/script.js` replaced with real URLs
- [ ] `currentDay` in `js/script.js` matches your actual progress
- [ ] Page title/description in `index.html` `<head>` reviewed
- [ ] Open Graph image at `assets/og-image.png` added (optional, referenced in `<head>` but not required for the site to work)
- [ ] Tested on a real phone (Instagram/Threads bio links open in an in-app browser — worth checking there specifically)
