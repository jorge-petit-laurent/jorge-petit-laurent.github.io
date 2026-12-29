# Jorge Petit-Laurent — personal site

Static site, no build step: this repository *is* the deployed site ([jorge-petit-laurent.github.io](https://jorge-petit-laurent.github.io)). Spanish by default, English toggle.

## Structure

- Page `index.html`, styles `css/styles.css` + `css/botanico.css` + `css/laminas.css`, scripts `js/data.js`, `js/plantas.js`, `js/arreglo.js`, `js/flora.js`, `js/laminas.js`, `js/app.js`, plates in `assets/lam/`.
  - **Curtains.** The opening and closing curtains are lithograph plates with a double-rule frame. In the opening, more foliage waits behind the name card; when the card fades the plate is full of plants, and on scroll they all draw back to the frame (`recogidas` in `js/flora.js`). The closing starts full and opens onto the contact card.
  - **One author per plate.** The opening is Claudio Gay, the closing is Poeppig (`data-autor`), and each window is Gay, Poeppig or Hooker (`autor` in `js/flora.js`). Never mix authors in a plate.
  - **Arrangement.** `js/arreglo.js` places the plants: large ones first, the rest filling in from behind. It reads the silhouettes in `js/plantas.js` (leaf and flower cells, stem base) so flowers stay uncovered. Windows get an even garland rooted at the frame; what changes between them is where the large flowers gather (`ACENTO`) and which ones they are.
  - **Relevance.** `RELEVANCIA` in `js/data.js` scores each achievement from 1 to 5 and names the author of its plates. 5 gets the largest, showiest flowers; 1 gets only ferns and leaves (`ramo` and `GALA` in `js/flora.js`).
  - **No repeats.** A species appears once in the opening and once in the closing. Windows may repeat one when an author has too few plants to go around, always far apart.
  - **Content first.** A window paints its card at once; plates start downloading after the visible photo, a few milliseconds of layout per frame, and each plant grows when its image arrives (`orla`, `brota`).
  - **Details.** Desktop gets idle sway, depth parallax and a plate-number caption on hover. Vine ornaments sit between sections, the route waypoints bloom, and a few sprigs cross the edge of the name card.
  - **Interior plates.** Every window (`data-open`) is a plate of the same atlas: paper, double rule, caption and plants around the card (`Botanico.orla`, same arrangement every time for each window). Cards with a `lam` field in `js/data.js` show a labelled specimen (`js/laminas.js`): `planta` is the file in `assets/lam/`, `modo` says where the labels go and `a` holds the point each label names, as a fraction of the image (`[x, y, xPhone, yPhone]`). Only real lithographs are used for plants. The heatwave chart (`paper`) is a time series: `serie.bits` holds one bit per day of heatwave in Santiago from 1980 to 2100, taken from Figure 5b of the article (`ini` and `fin` are the trend lines of the first and last day of the season).
  - **Sources.** `f..` Claudio Gay, *Atlas de la historia física y política de Chile* (1854); `p...` Poeppig & Endlicher, *Nova genera ac species plantarum* (1835-1845); `h...` J. D. Hooker, *Flora Antarctica* (1844-1847). The number in `p` and `h` files is the plate. Poeppig also covers Peru and the Amazon: use only species that grow in Chile.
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
