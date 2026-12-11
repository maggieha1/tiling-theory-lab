# Tiling Theory Lab

A free, interactive introduction to mathematical tilings for undergraduate students who know calculus. Built with **HTML, CSS and vanilla JavaScript**. No package installation, API key, backend, build system or external JavaScript libraries are needed.

## Publish to GitHub Pages (new repository)

1. On GitHub, click **New repository**. Choose a repository name, for example `tiling-theory-lab`, set its visibility to **Public**, and create it.
2. Upload these **four files directly to the repository's top level** (not inside an extra folder):
   - `index.html` — page structure
   - `style.css` — page layout and responsive styling
   - `app.js` — all lessons, interactive labs and quizzes
   - `README.md` — these instructions
3. Commit the files to your `main` branch.
4. In the repository choose **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then set **Branch: main** and **Folder: / (root)**; click **Save**.
5. In **Actions**, check that the Pages deployment succeeds. A repository called `tiling-theory-lab` under the account `YOUR-USERNAME` will normally be available at `https://YOUR-USERNAME.github.io/tiling-theory-lab/`. If you chose a different name, replace the last part with your repository name.

**Important:** The files must be named exactly `index.html`, `style.css`, and `app.js`, with the capitalization shown. Do not upload only the ZIP or nest the files inside a `tiling-theory-lab-final` folder.

### Local preview

Open `index.html` in a browser to run the site locally. You can also open the separate **standalone HTML preview** (if supplied), which embeds the CSS and JavaScript in a single HTML file. You do not need the standalone preview on GitHub.

### Updating the site later

Replace the updated files at the same repository level and commit them. Confirm the new commit appears in **Actions**. If a browser seems to retain an older copy, do a hard refresh (`Ctrl+Shift+R` on Windows; `Cmd+Shift+R` on macOS) and check the deployed commit. Stylesheet and script references include version identifiers to reduce caching issues.

## Course outline

| Module | Topic | Interactive lab |
|---|---|---|
| 1 | Introduction to tiling | Explore regular tessellations |
| 2 | Polygon angles | Build triangles from one vertex; fit polygons around a point |
| 3 | Vertex configurations | Build mixed-polygon vertex arrangements |
| 4 | Symmetry | Compare slides, turns and mirror reflections |
| 5 | Periodicity and lattices | Test repeating slides; vary a two-vector lattice |
| 6 | Nonperiodic order | Fibonacci substitution, periodicity comparison, Penrose rhombus patch |
| 7 | Proofs and obstructions | Place dominoes and explore the chessboard-color invariant |
| 8 | Mathematical biology | Nearest-seed Voronoi construction and cell-mosaic statistics |
| 9 | Research methodology | Reproducible Voronoi disorder experiment, CSV export and paper outline |

Each module includes an explanation and a short knowledge-check question. Completion state is saved in your browser's `localStorage` and is not sent anywhere. Simulations are run client-side and may need a modern browser.

## Important mathematical and scientific notes

- A **local** angle total of 360° does not by itself guarantee that polygons can tile the entire plane.
- The Fibonacci word demonstrates **one-dimensional** nonperiodic order; the Penrose rhombus example illustrates **two-dimensional** nonperiodic order. The finite patch is not a proof of aperiodicity. The relevant Penrose matching constraints matter.
- The Voronoi experiment is an **illustrative geometric model**, not a validated model of cell growth or mechanics. A Voronoi region is not necessarily the boundary of a real biological cell.
- The Voronoi experiment computes the fraction of **interior**, non-boundary-clipped six-sided regions. Reported error bars use sample standard deviations across repeated simulations, not confidence intervals. Random seeds are included in the exported CSV so the numerical experiment can be reproduced.
- For a research paper, students should independently validate results, consult relevant peer-reviewed literature, and distinguish simulation observations from biological claims.

## Suggested references

- Grünbaum, B., and Shephard, G. C. (1987). *Tilings and Patterns*. W. H. Freeman.
- Hales, T. C. (2001). The honeycomb conjecture. *Discrete & Computational Geometry*, 25, 1–22.
- Okabe, A., Boots, B., Sugihara, K., and Chiu, S. N. (2000). *Spatial Tessellations: Concepts and Applications of Voronoi Diagrams*, 2nd ed. Wiley.
- Baake, M., and Grimm, U. (2013). *Aperiodic Order*, Vol. 1. Cambridge University Press.
- Gibson, M. C., et al. (2006). The emergence of geometric order in proliferating metazoan epithelia. *Nature*, 442, 1038–1041.
- Penrose rhombus tiling background: https://tilings.math.uni-bielefeld.de/substitution/penrose-rhomb/

## Rights and license

No license file is included. Copyright ownership does **not** automatically grant others permission to reuse or modify the files. If you want the repository to be an open educational resource, choose and add an appropriate license (for example MIT for code; a Creative Commons license may be suitable for original educational writing). Check that you have permission to redistribute all included content.
