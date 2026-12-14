# Porcelain Traverse UI

![An illustrated rotating porcelain tile, transparent glaze and copper drafting gills](docs/visuals/hero.svg)

**A ceramics workshop you can operate, not just watch.**

Open a louver and see copper move before the heat follows. Move the glaze brush and watch the covered area settle behind it. Rotate an inlaid tile, change two independent caliper jaws, or compare cobalt depths. Porcelain Traverse pairs original procedural art with eight real browser controls and no runtime dependency.

[**Live studio**](https://brajesh31-dev.github.io/porcelain-traverse-ui/) · [Collection](#collection) · [Quickstart](#quickstart) · [Technical documents](docs/README.md) · [Distribution](#distribution)

## Collection

| Component | Element | Studio action | Install command, after publication |
| --- | --- | --- | --- |
| [Kiln Draft](https://brajesh31-dev.github.io/porcelain-traverse-ui/kiln-draft/) · [API](kiln-draft/README.md) | `<porcelain-traverse-kiln-draft>` | Open a damper; the copper louvers turn before the heat current speeds through the chamber. | `npm install @brajesh31-dev/porcelain-traverse-ui-kiln-draft` |
| [Glaze Load](https://brajesh31-dev.github.io/porcelain-traverse-ui/glaze-load/) · [API](glaze-load/README.md) | `<porcelain-traverse-glaze-load>` | Advance or reverse a brush in five passes; a coated area remains behind each leading stroke. | `npm install @brajesh31-dev/porcelain-traverse-ui-glaze-load` |
| [Tile Turn](https://brajesh31-dev.github.io/porcelain-traverse-ui/tile-turn/) · [API](tile-turn/README.md) | `<porcelain-traverse-tile-turn>` | Rotate a hand-painted tile by quarter-turns; the motif and cast shadow move together. | `npm install @brajesh31-dev/porcelain-traverse-ui-tile-turn` |
| [Slip Reserve](https://brajesh31-dev.github.io/porcelain-traverse-ui/slip-reserve/) · [API](slip-reserve/README.md) | `<porcelain-traverse-slip-reserve>` | Hold or lift an ivory mask; the patterned slip wash reveals a reserved outline beneath it. | `npm install @brajesh31-dev/porcelain-traverse-ui-slip-reserve` |
| [Kiln Course](https://brajesh31-dev.github.io/porcelain-traverse-ui/kiln-course/) · [API](kiln-course/README.md) | `<porcelain-traverse-kiln-course>` | Select firing shelves independently; porcelain stacks engage and their neighboring witness indicators light. | `npm install @brajesh31-dev/porcelain-traverse-ui-kiln-course` |
| [Cobalt Wash](https://brajesh31-dev.github.io/porcelain-traverse-ui/cobalt-wash/) · [API](cobalt-wash/README.md) | `<porcelain-traverse-cobalt-wash>` | Choose a glaze depth and compare pale, marine and deep underglaze fields as a separate reflection passes. | `npm install @brajesh31-dev/porcelain-traverse-ui-cobalt-wash` |
| [Caliper Span](https://brajesh31-dev.github.io/porcelain-traverse-ui/caliper-span/) · [API](caliper-span/README.md) | `<porcelain-traverse-caliper-span>` | Measure horizontal and vertical tile size with independent jaws and etched guides. | `npm install @brajesh31-dev/porcelain-traverse-ui-caliper-span` |
| [Quench Bath](https://brajesh31-dev.github.io/porcelain-traverse-ui/quench-bath/) · [API](quench-bath/README.md) | `<porcelain-traverse-quench-bath>` | Change the modeled cooling level; tile warmth changes after the leading waterline and rings settle. | `npm install @brajesh31-dev/porcelain-traverse-ui-quench-bath` |

## Choreography study

![Chromium sample frames showing kiln louvers, glaze transfer, and a rising quench waterline](docs/visuals/contact-study.png)

The glaze brush leads its ceramic coating. The damper opens as warm current follows. Shelf switches act independently, and the cooling control changes a visible waterline and tile tone. The motion is illustrative, not an accurate historical tool or thermal simulation or an external confirmation. See [material notes and sources](docs/MATERIALS.md).

## Quickstart

Play with the development Pages URL without a package:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/porcelain-traverse-ui/kiln-draft/kiln-draft.js"></script>
<porcelain-traverse-kiln-draft></porcelain-traverse-kiln-draft>
~~~

That URL is a moving preview, not a pinned release. For a local checkout, run `python3 -m http.server 8000 --bind 127.0.0.1` and open the gallery or any of its standalone routes. Use a browser entry point; do not import these element classes during SSR.

~~~js
await import('./kiln-course/kiln-course.js');
const proof = document.querySelector('porcelain-traverse-kiln-course');
proof.addEventListener('porcelain-traverse-change', (event) => {
  console.log(event.detail.layers);
});
~~~

## Distribution

| Channel | Status |
| --- | --- |
| GitHub Pages | Workflow prepared; publication and live test pending |
| Reviewed source / local npm pack | Independently packable; no authentication needed |
| GitHub Releases | No release yet; do not treat locals as published |
| GitHub Packages | Workflow staged; no registry package claimed |
| Public npm | Not published; verify separately |

Run `npm pack ./kiln-course --ignore-scripts` from the root to get a standalone tarball, then install that local path in a browser app. The umbrella `@brajesh31-dev/porcelain-traverse-ui` registers all eight or exposes one subpath per control.

## Development and verification

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
npm run test:browser
~~~

The browser test uses Chromium and the built Pages routes. Set `CHROME_PATH` if necessary. For keyboard and reduced-motion support see [ACCESSIBILITY](ACCESSIBILITY.md). The [API](docs/API.md) documents initial values, user events and integration limits. Read [RELEASE](RELEASE.md) before publishing.

Original code and procedural artwork © 2026 [Brajesh Kumar](https://github.com/brajesh31-dev), [MIT](LICENSE). Museum sources are linked for design context only; collection images and inscriptions are not used.
