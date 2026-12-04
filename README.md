# COVEX project page

Static site (plain HTML, CSS and JavaScript) for the repository `nesl/covex-web`. Open `index.html` locally or serve the folder with GitHub Pages.

Pages URL: https://nesl.github.io/covex-web/

## Files
- `index.html`: the page.
- `assets/css/style.css`: styles, with light and dark themes.
- `assets/js/main.js`: result filters, the detail view, figure zoom, theme toggle, BibTeX copy button and section highlighting.
- `assets/fig/`: figures.
  - Plots are SVG, converted with `pdftocairo -svg` from the v4.16c paper panels (`figures/paper/selected_v4/panels`, branch `figs-v416-appendix`, commit ab26f998). Paper Figs. 6, 7 and 8 are `Fig06_*`, `Fig07_*` and `Fig08_*` (built in the repository as `Fig5_*`, `Fig7_*` and `Fig8_*`); Figs. D.1 and E.1 are `FigD1_belief` and `FigE1_memory`.
  - `Fig01_teaser.svg` and `AppC_all_a.svg` (all baselines) were recompiled from their `.pgf` files without citations, with XeLaTeX and Libertinus Serif.
  - `system.png`, `timing.png` and `testbed.png` are cropped from the paper. Replace them with the source exports if available.
  - `og.png` is the link-preview image.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.

## To change on release
- Header buttons in `index.html`: replace `class="btn disabled" aria-disabled="true"` with `class="btn" href="..."` for Paper and Code.
- The notice at the top of the Reproducibility section.
- The venue line ("Manuscript under review") and the BibTeX entry, after acceptance.
- `Last updated` in the footer.
