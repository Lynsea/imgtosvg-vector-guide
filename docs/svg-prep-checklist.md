# SVG & Vector Export Pre-Flight Checklists

Target-specific verification checklists for assets prepared with [imgtosvg](https://imgtosvg.app/) (`Img to SVG Converter`, `SVG Optimizer`, `SVG Viewer`, and `SVG to PNG Converter`).

---

## 1. Web & Figma Brand Assets (`SVG`)

- [ ] **Clean background**: Verify `Remove Background` (`4-Border Flood` or `Global Color` / `Pick BG` eyedropper) stripped opaque backdrops cleanly.
- [ ] **Compact palette**: Check `Palette → Extracted Swatches` and merge near-duplicate anti-aliased hex shades via `Merge Selected`.
- [ ] **No hairline gaps**: Enable `Gap Filler` under `Export → Draw Style` when exporting multi-color `Stacked` vectors for web/Figma rendering.
- [ ] **Editable grouping**: Set `Group By → Color (<g> layers)` (`Easy editing`) if designers need per-color layer selection in Figma or Illustrator.
- [ ] **Clean markup**: Run the exported file through [SVG Optimizer](https://imgtosvg.app/svg-optimizer) to remove XML preambles, comments, unused `<defs>`, and trim coordinate decimals (`1 dec` or `2 dec`).

---

## 2. Cricut Design Space & Silhouette Studio (`SVG` / `EPS`)

- [ ] **Single-color trace**: Use `B&W Cut` or `Line Art` and tune `Ink Threshold` (`20–235`) using the live `Split` curtain view.
- [ ] **No double-cuts**: Under `Export → Optimize For`, select `Cutting & laser` so `Shape Stacking` is set to `Cut-outs (No Overlap)` rather than `Stacked`.
- [ ] **Stray speck cleanup**: Raise `Noise / Speckle Filter (px)` (`6–14`) or switch to `Edit` canvas mode to delete tiny unwanted shapes that would nick vinyl.
- [ ] **Layer alignment**: Toggle `Registration Marks (Vinyl Alignment)` when cutting multi-layer transfer vinyl.
- [ ] **Wireframe check**: Switch to `Outlines` view and zoom in to confirm closed, smooth contours before downloading.

---

## 3. Laser Cutters & CNC Routers (`DXF` / `SVG`)

- [ ] **Zero overlap**: Confirm `Cut-outs (No Overlap)` is active so laser heads do not pass twice over shared seams.
- [ ] **Stroke-friendly output**: Select `Cutting & laser` (`Outlines` draw style) and export `DXF` for CAD/CAM toolpath import.
- [ ] **Smooth corners**: Tune `Corner Angle (°)` (`20–120`) and `Simplify Paths` (`0.5–1.5`) to minimize unnecessary node chatter along straight edges.

---

## 4. Wide-Format Print & Prepress (`PDF` / `EPS`)

- [ ] **True vector format**: Export `PDF` (PDF 1.4 vector paths) or `EPS` (PostScript EPSF-3.0) directly from [Img to SVG Converter](https://imgtosvg.app/).
- [ ] **Higher coordinate precision**: Use `Decimals: 2 (Balanced)` or `3 (Exact)` when scaling artwork for large-format banners.
- [ ] **High-DPI fallback**: When a RIP or proof sheet requires a raster preview, export `4x PNG` or batch-render custom scales (`1x`–`8x`) via [SVG to PNG Converter](https://imgtosvg.app/svg-to-png).

---

## 5. React JSX & CSS Icon Pipeline (`/svg-viewer` + `/svg-optimizer`)

- [ ] **Strip bloat first**: Clean editor metadata (`xmlns:inkscape`, `xmlns:sodipodi`, `<metadata>`, `<title>`, `<desc>`), empty `<g>` groups, and fixed `width`/`height` attributes in [SVG Optimizer](https://imgtosvg.app/svg-optimizer).
- [ ] **Contrast test**: Preview on `Checkerboard`, `Light (#ffffff)`, and `Dark (#0f172a)` backdrops inside [SVG Viewer](https://imgtosvg.app/svg-viewer).
- [ ] **Convert attributes cleanly**: Export `React JSX Component` (camelCased props such as `strokeWidth`, `strokeLinecap`, `fillRule`) or `CSS Background URL` (properly escaped `#` → `%23` Data URI).
- [ ] **Responsive scaling**: Confirm `viewBox` is preserved so CSS width/height classes scale icons predictably.
