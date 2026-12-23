# Jorge Petit-Laurent — personal site

Static site, no build step: this repository *is* the deployed site ([jorge-petit-laurent.github.io](https://jorge-petit-laurent.github.io)). Spanish by default, English toggle.

## Structure

- Page `index.html`, styles `css/styles.css` + `css/botanico.css` + `css/laminas.css`, scripts `js/data.js`, `js/flora.js`, `js/laminas.js`, `js/app.js`, plates in `assets/lam/`.
  - **Curtains.** The opening and closing curtains are lithograph plates with a double-rule frame. Claudio Gay's plants root at the frame and close the plate; on scroll they retract and splay toward the corners (`js/flora.js`), and they close again at the contact.
  - **Details.** Desktop gets idle sway, depth parallax and a plate-number caption on hover. Vine ornaments sit between sections, the route waypoints bloom, and a few sprigs cross the edge of the name card.
  - **Interior plates.** Every window (`data-open`) is a plate of the same atlas: paper, double rule, caption and plants rooted at the frame (`Botanico.orla`, same arrangement every time for each window). Cards with a `lam` field in `js/data.js` show a labelled specimen (`js/laminas.js`): `planta` is the file in `assets/lam/`, `modo` says where the labels go and `a` holds the point each label names, as a fraction of the image (`[x, y, xPhone, yPhone]`). Only real lithographs are used for plants. The heatwave chart (`paper`) is a time series: `serie.bits` holds one bit per day of heatwave in Santiago from 1980 to 2100, taken from Figure 5b of the article (`ini` and `fin` are the trend lines of the first and last day of the season).
  - **Plates.** `assets/lam/` holds each plate in two sizes (`-s` 480 px, `-l` 840 px) with the shadow baked in, so the page uses no CSS filters.
  - **Mobile.** Fewer plants and native scroll (no Lenis).
  - **Scroll positions.** ScrollTrigger positions are recomputed when section heights change.
- **`/botanico/`** redirects to `/`, so links shared earlier keep working.

Unknown paths (e.g. the removed `/clasico/`) fall back to `404.html`, which redirects to `/`.

## Editing content

- Career/CV facts live in `index.html` (Spanish) and `I18N_EN` in `js/data.js` (English). Keep the keys in sync.
- Photos used in the windows need their size in `PHOTO_SIZE` (`js/data.js`).
- The route on the "Ruta" section is the `TRAIL` array at the top of the timeline block in `js/main.js`.
- The LinkedIn activity cards link to the profile's activity page; swap in specific post URLs when you have them.

## Running locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```
