# Tiling Theory Lab

A free, interactive introduction to mathematical tilings for undergraduate students who know calculus. Built with **HTML, CSS and vanilla JavaScript**. No package installation, API key, backend, build system or external JavaScript libraries are needed.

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

Each module includes an explanation and a short knowledge-check question.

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

## License

The original website source code (HTML, CSS, and JavaScript) is licensed under the [MIT License](LICENSE). The original educational explanations, exercises, and diagrams are licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/); see [LICENSE-CONTENT.md](LICENSE-CONTENT.md). Third-party materials and cited sources remain subject to their respective rights.


