# Tile Turn

Rotate a hand-painted tile by quarter-turns; the motif and cast shadow move together.

[Live component](https://brajesh31-dev.github.io/porcelain-traverse-ui/tile-turn/)

```html
<porcelain-traverse-tile-turn></porcelain-traverse-tile-turn>
```

`npm install @brajesh31-dev/porcelain-traverse-ui-tile-turn` requires registry publication.

**API:** 0–3 quarter turns, wraps at each end. Emits {count}. User actions emit composed, bubbling `porcelain-traverse-change`. Property setters are silent.
